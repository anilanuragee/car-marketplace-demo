'use strict';

const express = require('express');
const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const websiteDirectory = path.join(__dirname, '..', 'Website');
const port = process.env.PORT || 3000;
const CARINFO_API_KEY = process.env.CARINFO_API_KEY || '';

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function extractVehicleData(html, registrationNumber) {
  const vehicleData = Object.create(null);
  const titleRegex =
    /data-testid="expandable-info-tile-item-title-\d+"[^>]*>([\s\S]*?)<\/p>/g;
  let match;

  while ((match = titleRegex.exec(html)) !== null) {
    const title = decodeHtml(match[1].replace(/<[^>]*>/g, ''));
    const nextTitle = html.indexOf(
      'data-testid="expandable-info-tile-item-title-',
      titleRegex.lastIndex
    );
    const section = html.slice(
      titleRegex.lastIndex,
      nextTitle === -1 ? undefined : nextTitle
    );
    const subtitleMatch = section.match(
      /data-testid="expandable-info-tile-item-subtitle-\d+"[^>]*>([\s\S]*?)<\/p>/
    );
    const badgeMatch = section.match(
      /data-testid="[^"]*"[^>]*>(ACTIVE|INACTIVE|EXPIRED)<\/[^>]+>/i
    );
    const value = subtitleMatch
      ? decodeHtml(subtitleMatch[1].replace(/<[^>]*>/g, ''))
      : badgeMatch
        ? badgeMatch[1]
        : null;

    if (title && value) {
      vehicleData[title] = value;
    }
  }

  vehicleData.registrationNumber = registrationNumber;
  return vehicleData;
}

app.get('/api/health', (request, response) => {
  response.json({ status: 'ok' });
});

app.get('/api/rc-search', async (request, response) => {
  response.set('Cache-Control', 'no-store');
  const query = request.query.vehicleNumber;
  const vehicleNumber = typeof query === 'string' ? query.trim().toUpperCase() : '';

  if (!/^[A-Z0-9-]{5,15}$/.test(vehicleNumber)) {
    return response.status(400).json({
      error: 'Provide a valid vehicleNumber containing 5 to 15 letters, numbers, or hyphens.'
    });
  }

  const upstreamUrl = new URL('https://carinfo.app/garage/rc-search/');
  upstreamUrl.searchParams.set('vehicleNumber', vehicleNumber);
  let upstreamResponse;

  try {
    upstreamResponse = await fetch(upstreamUrl, {
      headers: {
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'max-age=0',
        Referer: 'https://carinfo.app/',
        cookie: CARINFO_API_KEY
      },
      signal: AbortSignal.timeout(10000)
    });
  } catch (error) {
    const timedOut = error instanceof Error
      && (error.name === 'TimeoutError' || error.name === 'AbortError');
    return response.status(timedOut ? 504 : 502).json({
      error: timedOut
        ? 'The vehicle lookup service timed out.'
        : 'Could not reach the vehicle lookup service.'
    });
  }

  try {
    const body = Buffer.from(await upstreamResponse.arrayBuffer());
    const contentType = upstreamResponse.headers.get('content-type');
    const contentDisposition = upstreamResponse.headers.get('content-disposition');
    const responseText = body.toString('utf8');

    if (responseText.includes('data-testid="expandable-info-tile-item-title-')) {
      const vehicleData = extractVehicleData(responseText, vehicleNumber);
      if (Object.keys(vehicleData).length > 1) {
        return response.status(upstreamResponse.status).json(vehicleData);
      }
    }

    response.status(upstreamResponse.status);
    if (contentType) response.set('Content-Type', contentType);
    if (contentDisposition) response.set('Content-Disposition', contentDisposition);
    return response.send(body);
  } catch {
    return response.status(502).json({
      error: 'Could not read the response from the vehicle lookup service.'
    });
  }
});

app.get('/', (request, response) => {
  response.sendFile(path.join(websiteDirectory, '01-home.html'));
});

app.use(express.static(websiteDirectory));

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
