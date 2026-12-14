MILO SECURITY SERVICES — GITHUB PAGES WEBSITE
================================================

PACKAGE CONTENTS
- index.html                 Website content and page structure
- styles.css                 Responsive styling and accessibility states
- script.js                  Navigation, multi-service enquiry and email-draft handoff
- assets/milo-logo.png       Milo logo carried over from the previous project
- PRIVACY.md                 Text of the privacy notice shown on the website
- PUBLICATION_CHECKLIST.txt  Owner checks to complete before public promotion

WHAT HAS BEEN IMPROVED
- Clear Johannesburg / Booysens positioning and more specific page title.
- Removed unsupported live accreditation and B-BBEE status claims from the hero / trust strip.
- Added a supplier-document request route without asserting unverified credentials.
- Added service-area qualification: visitors are asked for a suburb so Milo can confirm availability.
- Multi-select services; choosing another service does not replace the first.
- Event date and guest-count fields appear when Event security is selected.
- Name, suburb and at least one contact method are required; email format is checked.
- Phone validation accepts spaces and +27 formatting.
- Enquiry review screen, copy-to-clipboard fallback and explicit email-draft handoff.
- Clear statement that no message is sent until the visitor presses Send in their email app.
- WhatsApp button uses dark text on green and hides while the contact form is in view.
- Privacy notice explains what the static website does and does not collect.
- No customer references, staff personal numbers, or unverified response-time promises are published.

CONTACT DETAILS IN THIS BUILD
- Sales telephone: 011 496 1119
- Email: info@milosecurity.co.za
- WhatsApp: +27 67 748 6997 (temporary number supplied for this build; confirm business control before launch)
- Address: 35 Koster Street, Booysens, 2091, Johannesburg, South Africa

IMPORTANT: EMAIL FORM BEHAVIOUR
This is a static GitHub Pages website. The enquiry form does NOT send email by itself and does NOT submit/store form data on a server. It validates the entries, creates a reviewable message in the browser, and then lets the visitor either copy it or open their own email app. The visitor must press Send. This preserves the agreed no-paid-service approach.

GITHUB PAGES UPDATE (ANDROID-FRIENDLY)
1. Download and extract this ZIP on your phone.
2. Open your existing Milo website repository on GitHub.
3. Upload/replace index.html, styles.css and script.js in the repository root.
4. Upload/replace assets/milo-logo.png inside the existing assets folder.
5. Commit the changes. Do not upload the enclosing project folder as a ZIP.
6. If a CNAME file still exists in the repository while you are using the github.io preview address, remove that old CNAME file until the custom domain is ready. Do not create a new CNAME yet.
7. Open the GitHub Pages URL and test the checklist below.

CUSTOM DOMAIN
No CNAME file is included because the custom domain is not yet being connected. When the domain is ready, add the exact hostname in GitHub Pages Settings and follow GitHub's current DNS instructions at the domain registrar. Only then create the matching CNAME file in the repository root.

TECHNICAL CHECKS
- Keep GitHub Pages source set to main / root.
- Test the site on Android and desktop at narrow and wide widths.
- Test multiple services, event fields, required fields, copy, email draft, phone link and WhatsApp link.
- Confirm the email and phone are answered by the intended business.
- Confirm the WhatsApp number belongs to / is controlled by Milo and is intended for customer enquiries.
- Confirm the logo is the approved current brand asset; this image was carried over from the previous project and may be a crop from the profile PDF.

This package is technically structured for static GitHub Pages hosting. Public launch and advertising still require the business-owner checks in PUBLICATION_CHECKLIST.txt.
