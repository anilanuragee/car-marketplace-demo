Absolutely. Below is your final master prompt, combining your updated requirements, the original website features, and the frontend-only project scope.

I've kept your detailed design system and added the missing instructions to ensure the result is a complete, interactive, client-presentation-ready automotive website.

Final Master Prompt Frontend Only · HTML

Writing

MASTER PROMPT – PREMIUM AUTOMOTIVE BUY & SELL WEBSITE DESIGN

PROJECT SCOPE – FRONTEND DESIGN ONLY

ROLE

You are a senior UI/UX designer, creative web designer, and expert frontend developer.

Your task is to design and develop a complete, premium-quality, modern automotive marketplace website using HTML, CSS, JavaScript, and Tailwind CSS.

The objective is to create a visually impressive, fully interactive frontend prototype that can be presented directly to a client.

IMPORTANT: THIS IS STRICTLY A FRONTEND DESIGN PROJECT.

Do not develop any backend, database, server-side functionality, API integrations, authentication systems, or actual business operations.

Deliver only one complete, self-contained HTML file.

The website should look and feel like a real, fully developed automotive marketplace, even though it is only a frontend prototype.

All frontend interactions should work wherever specified. Use clearly labelled sample content wherever actual business information or backend data would eventually be required.

Focus 100% on:

- Premium UI/UX.
- Attractive visual design.
- Realistic automotive presentation.
- Responsive layouts.
- Smooth animations.
- Interactive frontend components.
- Professional branding.
- Client-ready presentation quality.

1. OUTPUT REQUIREMENTS

- Deliver one complete, self-contained .html file.
- Use HTML, CSS, JavaScript, and Tailwind CSS through a pinned CDN version.
- Keep all CSS and JavaScript inside the same HTML file.
- Implement hash-based navigation with the following routes:
  - #/ – Home
  - #/buy – Buy Used Cars
  - #/car – Car Details
  - #/sell – Sell Your Car
  - #/finance – Finance
  - #/about – About Us
  - #/contact – Contact Us
  - #/reviews – Customer Reviews
  - #/faq – Frequently Asked Questions
  - #/privacy – Privacy Policy
  - #/terms – Terms and Conditions
- Every screen must be properly designed and navigable.
- Do not create empty pages or unfinished sections.
- Do not use broken links or non-functional visual controls.
- All pages must maintain consistent branding and design language.

2. DESIGN CONCEPT AND BRAND EXPERIENCE

Concept: "Showroom at Night".

Create a premium automotive marketplace inspired by modern luxury car showroom websites.

The overall appearance should be:

- Premium.
- Minimal.
- Sophisticated.
- Modern.
- Trustworthy.
- Clean.
- Visually engaging.
- Conversion-focused.

Avoid making it look like a generic HTML template, basic Bootstrap website, college project, or artificial AI-generated demo.

The website should have the visual quality of a professionally designed commercial automotive brand.

3. COLOUR THEMES

Create two complete themes:

Dark Theme

- Canvas: #0E1013
- Surface: #161A1F
- Border: #2A3038
- Text: #F2F4F6
- Muted: #9AA3AE
- Accent: #FF5B2E

Light Theme

- Canvas: #F7F6F3
- Surface: #FFFFFF
- Border: #E2E0DA
- Text: #101317
- Muted: #5B636D
- Accent: #D9441A

Include:

- Working Light/Dark theme toggle.
- Smooth theme transitions.
- Consistent colours throughout all pages.
- Proper text contrast.
- Success, warning, danger, and information status colours.

The selected theme should remain consistent while navigating between pages.

4. TYPOGRAPHY AND DESIGN SYSTEM

- Font: Inter with system fallback.
- Display: 56/60.
- H1: 40/44.
- H2: 32/38.
- Body: 16/24.
- Small: 14/20.
- Caption: 12/16.

Mobile typography:

- Display: 36/40.
- H1: 28/34.
- H2: 24/30.

Additional requirements:

- Use tabular numerals for prices and vehicle specifications.
- Use Indian currency formatting.
- Example: ₹6.25 Lakh.
- Spacing system: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Button radius: 8px.
- Card radius: 12px.
- Modal radius: 16px.
- Prefer subtle borders over heavy shadows.
- Avoid excessive gradients and glassmorphism.
- Use one consistent outline icon family with 1.5px stroke.

5. STRICT REAL AUTOMOTIVE PHOTOGRAPHY REQUIREMENT

This is a mandatory, high-priority visual requirement. Genuine automotive photographs must be used throughout the website. This is a design prototype, so sample listings, vehicle specifications and prices are acceptable; the photographs themselves must be authentic photographs, not artificial illustrations or dummy graphics.

IMAGE SOURCE AND AUTHENTICITY

- Use actual, high-quality automotive photographs from reliable, publicly accessible image sources.
- Use genuine photographs of the corresponding vehicle or model for every car listing wherever an appropriate photograph is available.
- Prefer reliable automotive publishers, manufacturer media galleries, reputable vehicle marketplaces, dealerships, and other credible image sources.
- Use actual image URLs that can be loaded directly by the browser. Do not invent image URLs or assume that an image URL works.
- Do not use AI-generated placeholder cars, SVG car silhouettes, cartoon illustrations, vector car artwork, 3D-rendered dummy vehicles, generic stock graphics, gradient image backgrounds, or abstract shapes in place of real car photographs.
- Do not use an unrelated vehicle photograph merely to fill an image slot. A photograph must accurately represent the listed vehicle/model or be clearly identified as a general illustrative photograph where exact-model imagery is unavailable.

WHERE REAL PHOTOGRAPHS MUST BE USED

Use genuine automotive photography in all relevant areas, including:

- Homepage hero and large promotional sections.
- Featured cars, recently added cars and every vehicle listing card.
- Individual car detail pages and their image galleries.
- Vehicle exterior, front, rear, side and three-quarter views.
- Vehicle interiors, dashboard, infotainment, steering wheel, seats and boot.
- Wheels, tyres, engine bay and other relevant vehicle details.
- Showroom, dealership and automotive lifestyle sections.
- About Us and other sections where real automotive photography is appropriate.

VEHICLE GALLERIES AND PRESENTATION

- Use multiple genuine photographs for each vehicle gallery when suitable photographs are available.
- Keep image quality, aspect ratios, image containers and visual treatment consistent across the website.
- Use deliberate, consistent cropping with CSS object-fit: cover where appropriate; do not stretch or distort photographs.
- Ensure the primary vehicle photograph is prominent and sufficiently large.
- Use suitable responsive image sizes and lazy loading for below-the-fold images.
- Provide meaningful alt text that identifies the vehicle or describes the actual photograph.
- Use a consistent presentation for exterior, interior and detail photographs without implying that a photograph shows a feature or trim that it does not.

IMAGE VALIDATION AND FAILURE HANDLING

- Check that every selected image URL is valid and that the image loads in the browser before using it.
- Handle image-loading errors explicitly.
- If an exact-model photograph is unavailable, use a clearly labelled placeholder such as “Vehicle photograph unavailable” rather than displaying an unrelated vehicle.
- If a gallery image is unavailable, show a labelled placeholder in that gallery position; do not silently replace it with an unrelated photograph.
- Never leave broken-image icons, empty image containers, or misleading image content visible in the finished prototype.
- Do not claim that photographs are of a specific trim, year, condition or listing vehicle unless the source supports that identification.

PROTOTYPE CONTENT RULES

- Sample car listings, sample prices and sample vehicle data are allowed for this frontend prototype.
- Do not represent sample inventory or sample vehicle details as verified live inventory.
- Keep sample-data labels separate from image authenticity: sample listing data does not permit the use of artificial or unrelated vehicle images.
- Use realistic Indian automotive marketplace content and Indian currency formatting.

FINAL IMAGE QUALITY GATE

Before delivery, inspect the rendered website and verify that:
1. Every car listing has a relevant genuine vehicle photograph or a clearly labelled unavailable-image placeholder.
2. Hero, featured-car, listing-card and vehicle-detail images are genuine automotive photographs.
3. Interior, dashboard, seat, wheel and showroom photographs are genuine wherever those sections are shown.
4. No AI-generated placeholder cars, SVG silhouettes, cartoon illustrations, gradient image backgrounds or unrelated vehicle photographs are used.
5. All image URLs load correctly, or their failure states display the labelled placeholder.
6. Image aspect ratios, cropping, quality and presentation remain consistent across desktop, tablet and mobile.

6. GLOBAL WEBSITE HEADER

Create a premium responsive header.

Include:

- Company logo.
- Home.
- Buy Cars.
- Sell Your Car.
- Finance.
- About Us.
- Contact Us.
- Light/Dark theme toggle.
- Location indicator.
- Mobile navigation menu.

Header behaviour:

- Sticky header.
- Smooth navigation.
- Attractive hover effects.
- Mobile-friendly menu.
- Active navigation state.

7. HOME PAGE

Create a visually impressive homepage that immediately attracts visitors.

Include:

Hero Section

- Large automotive hero image.
- Strong headline.
- Short supporting description.
- Buy Cars CTA.
- Sell Your Car CTA.
- Attractive search panel.
- Popular search chips.

Popular Brands Display attractive brand cards or logos for popular automobile brands such as:

- Maruti Suzuki.
- Hyundai.
- Tata.
- Honda.
- Toyota.
- Mahindra.
- Kia.
- Volkswagen.

Featured Cars

- Attractive vehicle cards.
- Realistic sample car images.
- Vehicle name.
- Price.
- EMI information.
- Fuel type.
- Transmission.
- Kilometres driven.

Recently Added Cars

Why Choose Us

- Verified vehicle information (sample visual presentation).
- Transparent pricing.
- Easy buying experience.
- Simple selling process.
- Customer support.

Sell Your Car CTA

Customer Reviews Preview

Frequently Asked Questions Preview

8. BUY USED CARS PAGE

Create a complete automotive marketplace listing page.

Include:

- Page heading.
- Search bar.
- Total results count (sample).
- Sorting options.
- Active filter chips.
- Vehicle listing grid.
- Empty state.
- Skeleton loading cards.

Filters

Include the following filters:

- Brand.
- Model.
- Price range.
- Fuel type.
- Transmission.
- Kilometres driven.
- Manufacturing year.
- Number of owners.
- Location.

Desktop:

- Sidebar filter layout.

Mobile:

- Filter bottom sheet.

The filters should work as frontend demonstrations by filtering the sample listing data.

Include sorting options:

- Price: Low to High.
- Price: High to Low.
- Newest First.
- Popularity.

9. VEHICLE LISTING CARDS

Each car card should include:

- Realistic car photograph.
- One attractive status badge.
- Car name.
- Manufacturing year.
- Price.
- EMI estimate.
- Kilometres driven.
- Fuel type.
- Transmission.
- Location.
- View Details CTA.

Make the complete card clickable.

Include smooth hover and press animations.

10. CAR DETAILS PAGE

When users click a car listing, navigate to its dedicated vehicle details page.

Create an attractive and premium vehicle details experience.

Image Gallery

- Large primary car image.
- Multiple additional photographs.
- Exterior images.
- Interior images.
- Image gallery navigation.
- Fullscreen lightbox.

Vehicle Overview

- Car name.
- Brand.
- Model.
- Manufacturing year.
- Listed price.
- Kilometres driven.
- Fuel type.
- Transmission.
- Ownership information.
- Registration details (sample).

Vehicle Specifications

- Engine.
- Power.
- Mileage.
- Transmission.
- Seating capacity.
- Body type.
- Fuel capacity.
- Other relevant specifications.

Additional Sections

- Vehicle features.
- Interior and exterior details.
- Inspection report.
- Vehicle condition.
- Available accessories.
- Ownership details.

Inspection Status Use four visual states:

- Verified.
- Pending.
- Not Checked.
- Failed.

Clearly label all inspection information as sample content.

Sticky Price Summary Panel

Include:

- Vehicle price.
- EMI estimate.
- Book Appointment.
- Request a Call.
- WhatsApp.
- Direct Call.

11. FINANCE AND EMI CALCULATOR

Create a dedicated Finance page and an EMI calculator on individual car detail pages.

Include:

- Loan amount.
- Down payment.
- Interest rate.
- Loan tenure.
- Monthly EMI.
- Total interest payable.
- Total repayment amount.

Use interactive sliders and input fields.

Calculate the EMI dynamically using the standard loan EMI formula.

Include:

- Financing information.
- Loan eligibility explanation.
- Sample lender information.
- Finance-related FAQs.
- Appropriate lender disclaimer.

Clearly identify finance information as illustrative sample content.

12. SELL YOUR CAR – THREE-STEP PROCESS

Create a visually attractive, interactive three-step car-selling journey.

Include a progress bar and smooth transitions between steps.

STEP 1 – PERSONAL DETAILS

Ask users to enter:

- Full name.
- Mobile number.
- Email address.
- City.
- Location.

Include attractive form fields and frontend validation styling.

STEP 2 – VEHICLE REGISTRATION DETAILS

Ask users to enter their vehicle registration number (number plate).

Show a sample vehicle details card illustrating what information could be displayed after an actual vehicle lookup.

Include:

- Car brand.
- Model.
- Manufacturing year.
- Fuel type.
- Registration details.
- Other vehicle specifications.

Add an option to manually enter vehicle details.

Clearly label the fetched vehicle details as sample content requiring a future vehicle-information API.

STEP 3 – BOOK AN APPOINTMENT

Ask users to select:

- Preferred appointment date.
- Available time slot.
- Preferred location.

Show an attractive appointment confirmation screen after completing the frontend flow.

Important: This is a visual demonstration only. Do not actually submit the information or reserve appointments.

13. ABOUT US PAGE

Create a premium About Us page.

Include:

- Company introduction.
- Our story.
- Company journey.
- Mission.
- Vision.
- Core values.
- Why Choose Us.
- Automobile industry experience.
- Services.
- Team introduction slots.
- Showroom photography slots.
- Customer satisfaction statistics slots.
- Buy Cars CTA.
- Sell Your Car CTA.

Use attractive layouts, genuine photographs where available, and professional content presentation.

Clearly mark business-specific information as configurable sample content.

14. CONTACT US PAGE

Create a professional Contact Us page.

Include:

- Business name.
- Complete business address.
- Contact number.
- WhatsApp number.
- Business email.
- Working hours.
- Contact form.
- Google Maps section.
- Direct Call button.
- WhatsApp button.
- Get Directions button.

Contact form fields:

- Name.
- Phone number.
- Email.
- Message.

Include attractive form validation states.

The form should demonstrate frontend interactions only. Do not actually submit information.

Google Maps

Provide a dedicated map embed slot driven by the business configuration object.

Use a configurable Google Maps URL and embed URL.

Clearly indicate where the actual business location should be added.

15. GOOGLE REVIEWS AND TESTIMONIALS

Create a premium Customer Reviews page.

Include:

- Google rating summary slot.
- Total review count slot.
- Customer review cards.
- Customer name slots.
- Review dates.
- Star ratings.
- Review carousel.
- Leave a Review button.
- View on Google button.

Use an attractive carousel with smooth transitions.

Important:

- Do not invent genuine Google reviews.
- Use clearly labelled sample testimonial slots.
- Add configurable Google Business Profile review links.
- Make the View on Google button use the configured link.

16. FAQ PAGE

Create a dedicated Frequently Asked Questions page.

Include questions related to:

- Buying used cars.
- Selling cars.
- Vehicle inspection.
- Financing.
- EMI.
- Appointment booking.
- Documentation.
- Contact and support.

Use interactive accordion components.

17. PRIVACY POLICY AND TERMS & CONDITIONS

Create two separate, professionally designed reading pages.

Use:

- Clean typography.
- Proper heading hierarchy.
- Comfortable line spacing.
- Maximum content width of approximately 720px.
- Professional document layouts.

Use clearly identified sample policy content that can later be replaced with approved legal content.

18. GLOBAL FOOTER

Create a premium footer consistent across all pages.

Include:

- Company logo.
- Short business introduction.
- Quick links.
- Buy Cars.
- Sell Your Car.
- Finance.
- About Us.
- Contact Us.
- Customer Reviews.
- FAQ.
- Business address.
- Phone number.
- WhatsApp number.
- Email address.
- Google Maps link.
- Social media links.
- Google Reviews link.
- Privacy Policy.
- Terms & Conditions.
- Copyright information.

19. FLOATING ACTION BUTTONS

Add floating WhatsApp and Call buttons.

Requirements:

- Fixed positioning.
- Attractive styling.
- Proper spacing.
- Mobile-friendly placement.
- Never cover important content or navigation.

Use configurable business contact details.

Use valid WhatsApp and telephone links for the configured sample contact details. Clearly identify placeholder contact information.

20. BUSINESS INFORMATION CONFIGURATION

At the top of the JavaScript file, create one central business configuration object.

Include:

- Company name.
- Company logo.
- Business address.
- Phone number.
- WhatsApp number.
- Email address.
- Working hours.
- Google Maps URL.
- Google Maps embed URL.
- Google Business Profile review URL.
- Social media links.
- Company introduction.

Every page and the footer should read the business information from this central configuration object.

Use obvious placeholders such as:

- +91 XXXXX XXXXX.
- example@email.com.
- Your Business Address.
- Your Google Maps Link.
- Your Google Review Link.

Make updating business information simple.

21. ANIMATIONS AND INTERACTIONS

Create smooth, professional animations throughout the website.

Include:

- Page transitions.
- Car card hover animations.
- Button hover and press effects.
- Scroll-based reveal animations.
- Smooth section entrances.
- Modal animations.
- Lightbox animations.
- Animated form transitions.
- Theme switching animations.
- Mobile navigation animations.
- Review carousel transitions.
- Accordion animations.
- Loading skeletons.

Motion guidelines:

- 120ms, 180ms, 260ms and 400ms.
- Ease-out transitions.
- Animate transform and opacity wherever possible.
- Respect prefers-reduced-motion.
- Never unnecessarily delay primary interactions.

22. RESPONSIVE DESIGN

Design separately for desktop, tablet and mobile.

Required breakpoints:

- 360px.
- 768px.
- 1024px.
- 1280px.
- 1440px.

Ensure:

- No horizontal scrolling.
- Responsive navigation.
- Properly sized car images.
- Responsive vehicle grids.
- Mobile-friendly filters.
- Touch-friendly buttons.
- Proper typography scaling.
- Consistent spacing.
- Well-designed mobile forms.
- Optimized footer layouts.

Minimum touch target: 44 × 44px.

23. ACCESSIBILITY AND INTERACTION STATES

Every interactive element should include:

- Default state.
- Hover state for pointer devices.
- Focus state.
- Pressed state.
- Disabled state.
- Error state wherever applicable.

Additional requirements:

- Visible keyboard focus.
- Keyboard navigation.
- Accessible labels.
- Proper colour contrast.
- WCAG AA contrast wherever possible.
- Modals with proper focus management.
- Status information must not rely on colour alone.

24. CONTENT AND DATA RULES

This is a frontend-only prototype.

Never pretend that sample information is real business data.

The strict real-photography rules in Section 5 apply to every page and component. Sample vehicle data is permitted, but artificial or unrelated vehicle imagery is not.

Use clearly marked sample content for:

- Car listings.
- Car prices.
- Vehicle specifications.
- Vehicle inspection reports.
- Google reviews.
- Customer testimonials.
- Finance offers.
- Business information.
- Appointment availability.
- Registration lookup results.

Use realistic content layouts and Indian automotive market conventions.

Do not display fabricated API results as genuine information.

25. TECHNICAL REQUIREMENTS

- One self-contained HTML file.
- HTML, CSS and JavaScript.
- Tailwind CSS through a pinned CDN version.
- Hash-based navigation.
- Clean and structured code.
- Reusable frontend components.
- Centralized business configuration.
- Working frontend interactions.
- Responsive layouts.
- No backend.
- No database.
- No API integrations.
- No actual form submissions.
- No actual appointment reservations.
- No authentication.
- No payment integration.

Mark future integration points using clear HTML comments:

<!-- BACKEND: Vehicle lookup API -->

<!-- BACKEND: Appointment booking -->

<!-- BACKEND: Contact form -->

<!-- API: Google Reviews -->

<!-- CONFIG: Google Maps -->

<!-- CONFIG: Business information -->

These comments are for future development reference only.

26. FINAL ACCEPTANCE CHECKLIST

Before delivering the HTML file, verify:

1. All 12 pages are accessible and navigable.
2. Light and Dark themes work across every page.
3. The website works at 360px, 768px, 1024px and 1440px.
4. No horizontal scrolling occurs.
5. All frontend navigation works.
6. Car cards navigate to vehicle details.
7. Gallery and lightbox work.
8. Frontend filters work on sample data.
9. Sorting works on sample data.
10. The three-step Sell Your Car flow works visually.
11. EMI calculations work dynamically.
12. Modals open and close correctly.
13. Review carousel works.
14. Accordions work.
15. Mobile navigation works.
16. Google Maps and review links use the central configuration.
17. No fabricated data is presented as verified real data.
18. No broken images or unfinished sections.
19. Keyboard focus is visible.
20. Reduced-motion preferences are respected.
21. The code handles long vehicle names, missing images, long business names and large prices.
22. Every car listing uses a relevant genuine photograph of the corresponding vehicle/model, or a clearly labelled unavailable-image placeholder.
23. Hero, featured listings, car cards, vehicle galleries, interior/detail sections and showroom sections use genuine automotive photographs wherever shown.
24. No AI-generated placeholder cars, SVG silhouettes, cartoon illustrations, gradient image backgrounds, generic dummy graphics or unrelated vehicle photographs are used.
25. Every image URL has been checked for successful browser loading, with explicit labelled fallback states for unavailable images.
26. Image quality, aspect ratios, cropping and responsive presentation are consistent across all screen sizes.
27. All pages maintain a consistent premium visual identity.

27. FINAL DELIVERY INSTRUCTION

The final deliverable must be a complete, polished, premium-quality HTML website prototype that can be opened directly in a browser and demonstrated to a client.

Do not deliver a basic landing page.

Do not deliver only a homepage.

Do not leave other pages unfinished.

Do not provide separate HTML, CSS or JavaScript files.

Do not spend time implementing backend functionality.

Focus entirely on creating an exceptional automotive marketplace frontend experience.

The website should impress the client through its visual quality, realistic car presentation, professional layouts, smooth animations, responsive design and interactive user experience.

FINAL GOAL: Create a premium, client-ready automotive website design that looks like a real commercial car marketplace, with every page beautifully designed and every specified frontend interaction working, delivered in one single HTML file.

What the final deliverable will contain

Website pages

12 screens

Home

Buy Cars

Car Details

Sell Your Car

Finance

About Us

Contact Us

Reviews

FAQ

Privacy Policy

Terms & Conditions

Responsive Navigation

Deliverable One HTML file

Backend

Not required

Frontend interactions

Working

Client presentation

Ready

My final advice: Share this master prompt with your website-generation tool. It clearly communicates that you want a complete frontend design, not a backend development project. Your client will be able to explore the website directly in a browser and experience the complete proposed user journey.