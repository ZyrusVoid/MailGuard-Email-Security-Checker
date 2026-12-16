# MailGuard — Email Security Checker

A responsive, browser-based educational project that checks pasted email text for common phishing warning signs.


Live Demo - https://zyrusvoid.github.io/MailGuard-Email-Security-Checker/

## Features
- Sender, subject and message fields
- Rule-based checks for urgency, password requests, payment requests, secrecy, attachments and links
- Simple indicator score with explanations and safety recommendations
- Responsive desktop/mobile interface
- All analysis runs locally in the browser; no email text is sent to a server

## Run locally
Open `index.html` in a modern browser. No package installation or API key is required.

## Publish using GitHub Pages
1. Create a GitHub repository named `mailguard-email-security-checker`.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Copy the site URL shown in the Pages settings.

## Limitations
This is a student demonstration, not a production security gateway. It uses basic text-pattern matching and can produce false positives and false negatives. It does not inspect email headers, SPF, DKIM or DMARC, scan attachments, safely resolve URLs, or query threat-intelligence services. A low score does not mean an email is safe. Do not paste passwords, one-time codes or confidential information.
