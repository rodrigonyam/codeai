# Sunny Sip — Juice Bar Menu (Demo)

Open `index.html` in your browser to view the demo juice bar menu. This is a static front-end demo that demonstrates:

- A responsive menu layout (`index.html`, `css/styles.css`).
- Client-side interactivity: search, category filter, add-to-cart (`js/script.js`).
- Simple cart persistence via `localStorage`.

Commands

Open the page locally (Windows PowerShell):

```powershell
Start-Process .\index.html
```

Notes for contributors

- This is a front-end-only demo. To build a full ordering flow, implement an API endpoint to accept orders and replace the `alert` in `js/script.js` with a real request.
- To add menu items, edit the `MENU` array in `js/script.js` or load items from a JSON endpoint.
