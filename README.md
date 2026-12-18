# Ample Aesthetic Healthcare — HTML concept

This is a responsive, four-page static HTML prototype based on the supplied client PDF. Open `index.html` in a browser, or upload the folder to any static host. The navigation links connect Home, About Us, Services, and Contact.

## Design / conversion structure

- Home: focused hero, consultation CTA, six service previews, key trust points, concern navigation and a simple four-step care journey.
- About: brand story, values, actual team names/roles provided in the PDF.
- Services: all six care areas, expandable treatment lists from the PDF, and enquiry links.
- Contact: call links, WhatsApp consultation request, address, FAQ and map.
- Mobile: responsive navigation and persistent call/WhatsApp actions.

## Important before publishing

1. All treatment lists, provider names, location and phone details are drawn from the client PDF. **Hair transplantation is not listed in the PDF** and has not been added.
2. Photographs are **illustrative remote stock placeholders** (Unsplash image URLs), not photos of Ample or its team. The mockup needs an internet connection to display them. Replace with client-approved/licensed clinic photos before launch. Local brand mark was extracted from the user-provided PDF.
3. The consultation form currently **does not store leads**. It composes a WhatsApp message; the visitor chooses whether to send it. The number is from the supplied PDF. No backend or third-party form service is configured. An optional phone number, if entered, is included in the prepared WhatsApp message.
4. Before Meta ads launch, install the pixel / Conversions API through WordPress and verify consent, event attribution, conversion tracking, privacy notice and ad policy compliance. This prototype does not claim ad tracking is configured.
5. Before going live, review clinical/service language with the client, check URLs and third-party image licensing, provide a suitable privacy policy and replace demo copy where needed.
6. Fonts load from Google Fonts online, falling back to common system fonts when offline.

## Files

- `index.html`, `about.html`, `services.html`, `contact.html`
- `style.css` — shared design system and responsive styling
- `main.js` — mobile menu, WhatsApp form and service preselection
- `assets/ample-mark.png` — brand mark supplied within PDF

## WordPress migration

The sections, CSS styles and content are separated to make them straightforward to rebuild using WordPress block patterns / a page builder. Build an Elementor or Gutenberg global header/footer, then recreate each page and the contact workflow. Do not paste all four documents into one WordPress page.
