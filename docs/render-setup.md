# Render hosting

See the backend repository `docs/render-setup.md` for the two-repository hosting setup. This repository is a static site with an SPA rewrite. Configure VITE_CONTACT_API_URL and VITE_OPERATIONS_API_URL to the backend origin; never place RESEND_API_KEY in the static site environment.
