# PMQ Healthcare Solutions

React + Vite + Tailwind CSS starter website.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

- `src/components/` — reusable site components
- `src/pages/` — Home, About and Contact pages
- `src/data/services.js` — service card content
- `src/App.jsx` — shared layout and routing

## Before publishing

- Replace placeholder contact details in `Footer.jsx` and `Contact.jsx`.
- The consultation form currently performs client-side validation only. Connect `ContactForm.jsx` to a secure backend or CRM before launch.
- Confirm all service descriptions, operational claims, privacy and security statements.
- Replace or license imagery as appropriate for production use.
- Have qualified counsel/security personnel review any HIPAA-related representations before publishing them.
