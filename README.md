# Taxiapp-be

Node.js / Express backend for the Taxiapp API (bookings, uploads, email, push notifications).

## Run locally

```bash
npm install
npm start
```

Requires a `src/config.js` with database, SMTP, and port settings (not committed).

## Security notes

Dependency alerts are cleared via upgraded packages, npm `overrides`, removal of unused vulnerable packages (`jade` → `pug`, `onesignal-node` → local axios client, unused `firebase` / `express-mailer` / `sequelize` / `node-pushnotifications`), and a busboy 1.x upload adapter.
