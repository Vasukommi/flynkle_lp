# Flynkle Landing Page

🧠 **Flynkle** is your company’s AI Co-Pilot. This repo contains the public landing page (v1.x) built using HTML, CSS, and JavaScript.

---

## 🌐 Live Site  
👉 [https://flynkle.com](https://flynkle.com)

---

## 🚀 Latest Version

### v1.1.2 – April 21, 2025

- Security hardening: CSP and other security meta tags
- External links protected with `rel="noopener noreferrer"`
- Waitlist form fields validated with length limits

---

### v1.1.1 – April 20, 2025

- Slide-in animation effects for feature section  
- Touch feedback and focus states for buttons  
- Polished "Explore Features" button hover style  
- Footer social links added (LinkedIn, Twitter, Instagram, YouTube placeholders)  
- Logo click now reloads homepage  
- Accessibility improvements: `aria-*` labels, keyboard nav  
- Final polish: visual balance, spacing, and version tagging

---

### v1.1.0 – April 20, 2025

- Added working waitlist modal form (Formspree)  
- ESC key to close modal  
- Replaced broken "How It Works" image  
- Scroll-to-top button with smooth scroll and circular styling  
- SEO meta tags and Open Graph preview support  
- Added favicon for browser tab branding

---

### v1.0.0 – April 19, 2025

- Initial landing page launch  
- Hero section with mockup & floating cards  
- Agent picker section  
- Testimonials  
- CTA with branded copy  
- Fully responsive layout  
- Hosted on Hostinger at [flynkle.com](https://flynkle.com)

---

## 📦 Versioning

This is a static project, so versioning is maintained via:

- `.version` file in the root directory  
- Git tags (e.g., `v1.0.0`, `v1.1.0`, `v1.1.1`, `v1.1.2`)
- Patch notes tracked manually in `.version` and commits

### Creating a New Version

```bash
# After committing changes:
git tag v1.1.2 -m "Release v1.1.2 – security improvements"
git push origin main
git push origin v1.1.2