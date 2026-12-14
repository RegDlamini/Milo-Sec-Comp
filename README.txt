# Milo Security Services website starter

## Current setup
- Design direction: premium corporate
- Hosting target: GitHub Pages
- Temporary custom-domain placeholder: `www.milosecurity.co.za`
- Replace the placeholder with the confirmed domain before publishing.

## Files
- `index.html` — page structure and company content
- `styles.css` — responsive styling and Milo blue/white/grey palette
- `script.js` — mobile navigation and enquiry form behaviour
- `assets/milo-logo.png` — logo cropped from the supplied company profile
- `CNAME` — GitHub Pages custom-domain placeholder

## Preview locally
Open `index.html` in a browser. For a local development server, run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a new GitHub repository for the website.
2. Upload the contents of this folder to the repository's root (not the enclosing folder).
3. In repository Settings → Pages, choose deployment from the `main` branch and the root folder.
4. Keep the `CNAME` file in the repository root. It currently contains `www.milosecurity.co.za` as a placeholder.
5. In your domain registrar's DNS settings, add the DNS records GitHub Pages specifies for your chosen hostname. Do this only after confirming the final domain and checking GitHub's current instructions.
6. Once DNS is configured and propagated, enable Enforce HTTPS in the Pages settings.

## Before publishing
1. Confirm the logo crop is the approved high-resolution brand asset.
2. Confirm current PSIRA accreditation and BBBEE Level 1 status and any wording required.
3. Confirm all nine listed services are currently offered and available in the intended areas.
4. The enquiry form currently opens the visitor's email application; it does not send or store form data. Connect a secure form backend or form service before launch.
5. Replace the stock hero photograph with a licensed Milo team/site photograph where possible.
6. Add the final domain, hosting, SSL certificate, privacy notice and any cookie notice required for the final deployment.
7. Review contact details and obtain approval before publishing staff names, personal mobile numbers or client references.

The website content is based on the two supplied Milo documents. No client references or private staff mobile numbers have been published in this starter.
