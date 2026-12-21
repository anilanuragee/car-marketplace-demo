(function () {
  'use strict';

  const STORAGE_KEY = 'nocturne.dashboard.intakes.v1';
  const MAX_RECORDS = 100;
  const PHOTO_EDGE = 480;
  const PHOTO_QUALITY = 0.68;

  function imageFor(file) {
    if (typeof createImageBitmap === 'function') {
      return createImageBitmap(file).then(bitmap => ({
        image: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        release: () => bitmap.close()
      }));
    }

    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => resolve({
        image,
        width: image.naturalWidth,
        height: image.naturalHeight,
        release: () => URL.revokeObjectURL(url)
      });
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Could not read the selected photo "' + file.name + '".'));
      };
      image.src = url;
    });
  }

  function blobAsDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Could not convert a selected photo for browser storage.'));
      reader.readAsDataURL(blob);
    });
  }

  async function thumbnail(file) {
    if (!(file instanceof Blob) || !file.type || !file.type.startsWith('image/')) {
      throw new Error('A selected vehicle photo is not a readable image.');
    }
    const source = await imageFor(file);
    try {
      if (!source.width || !source.height) throw new Error('A selected photo has invalid dimensions.');
      const scale = Math.min(1, PHOTO_EDGE / Math.max(source.width, source.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(source.width * scale));
      canvas.height = Math.max(1, Math.round(source.height * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Photo thumbnail conversion is unavailable in this browser.');
      context.drawImage(source.image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(result => result ? resolve(result) : reject(new Error('Could not compress a selected photo.')), 'image/jpeg', PHOTO_QUALITY);
      });
      return await blobAsDataUrl(blob);
    } finally {
      source.release();
    }
  }

  function id() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    return 'intake-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }

  async function save(record) {
    const photos = await Promise.all((record.photos || []).map(async photo => ({
      section: String(photo.section || ''),
      name: String(photo.file.name || 'photo'),
      dataUrl: await thumbnail(photo.file)
    })));
    let current;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      current = raw === null ? [] : JSON.parse(raw);
      if (!Array.isArray(current)) throw new Error('Stored intake data is not an array.');
    } catch (error) {
      throw new Error('Could not read existing dashboard demo data: ' + error.message);
    }

    const createdAt = new Date().toISOString();
    const entry = {
      id: id(),
      kind: record.kind,
      sourcePath: record.sourcePath,
      sourceForm: record.sourceForm,
      createdAt,
      status: 'New',
      customer: {
        name: String(record.customer && record.customer.name || ''),
        phone: String(record.customer && record.customer.phone || ''),
        email: String(record.customer && record.customer.email || ''),
        city: String(record.customer && record.customer.city || ''),
        area: String(record.customer && record.customer.area || '')
      },
      photos
    };
    if (record.vehicle) entry.vehicle = record.vehicle;
    if (record.appointment) entry.appointment = record.appointment;
    if (record.message) entry.message = String(record.message);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([entry].concat(current).slice(0, MAX_RECORDS)));
    } catch (error) {
      throw new Error('Could not save this request in browser storage: ' + error.message);
    }
    return entry;
  }

  async function saveWithFeedback(form, record) {
    const button = form.querySelector('button[type="submit"]');
    let error = form.querySelector('[data-intake-error]');
    if (!error) {
      error = document.createElement('p');
      error.dataset.intakeError = '';
      error.setAttribute('role', 'alert');
      error.setAttribute('aria-live', 'assertive');
      error.tabIndex = -1;
      error.style.cssText = 'color:var(--bad);font-size:14px;margin:0';
      if (button) button.parentNode.insertBefore(error, button);
      else form.appendChild(error);
    }
    error.textContent = '';
    if (button) button.disabled = true;
    try {
      await save(record);
      return true;
    } catch (cause) {
      error.textContent = 'Your request was not saved. ' + (cause && cause.message ? cause.message : 'Please try again.');
      error.focus && error.focus();
      return false;
    } finally {
      if (button && button.isConnected) button.disabled = false;
    }
  }

  window.NocturneIntakeBridge = { saveWithFeedback };
})();
