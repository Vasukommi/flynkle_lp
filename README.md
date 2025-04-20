# Flynkle Landing Page

🧠 **Flynkle** is your company’s AI Co-Pilot. This repo contains the public landing page (v1.x) built using HTML, CSS, and JavaScript.

## 🌐 Live Site
👉 [https://flynkle.com](https://flynkle.com)

---

## 🚀 Latest Version

### v1.1.0 – April 20, 2025

- Added working waitlist modal form (Formspree)
- ESC key to close modal
- Replaced broken "How It Works" image
- Scroll-to-top button with smooth scroll and circular styling
- SEO meta tags and Open Graph preview support
- Added favicon for browser tab branding

---

## 📦 Versioning

This is a static project, so versioning is maintained via:

- `.version` file in the root directory
- Git tags (e.g., `v1.0.0`, `v1.1.0`)
- Patch notes tracked manually in `.version` and commits

### Creating a New Version

```bash
# After committing changes:
git tag v1.1.0 -m "Release v1.1.0 – Waitlist, SEO, OG tags, favicon, scroll button"
git push origin main
git push origin v1.1.0