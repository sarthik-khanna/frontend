# Creators.app

A Next.js front end built from the "Assignment" Figma file. There is no backend: data is sample data, and sign-in and saving are simulated.

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm test               # unit and component tests
npm run test:coverage
npm run lint
npm run build
```

## Screens

| Route | What it shows |
| --- | --- |
| `/` | Landing page with the sign-in, sign-up and profile dialogs |
| `/website` | Website preview with colour and font options |
| `/home` | Home with the "call starting soon" popup (`?call=live` for a started call, `?call=upcoming` for none) |
| `/bookings` | Requests and upcoming calls (`?call=soon` and `?call=live` for the other call states) |
| `/bookings/intro` | First visit to Bookings |
| `/bookings/availability` | Weekly hours, unavailable days and booking rules |

## Trying the sign-in flow

- **Existing account, phone code and taken usernames:** the demo values are at the top of `src/lib/auth.ts`.
- **New account:** use any other email address.

## Where things are

- `src/app`: routes
- `src/components`: UI, grouped by screen, with shared pieces in `ui/`
- `src/lib`: sample data and logic with no UI
- `src/app/globals.css`: design tokens (colours, shadows, animations)
- `tests`: Vitest and Testing Library
