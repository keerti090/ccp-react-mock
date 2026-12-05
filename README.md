# CP-mock-react

React port of `../CP-mock` (Angular) built with the `uilib-react` package (MUI-based).
Routes: `/login`, `/signup`, `/dashboard` (guarded; mock auth stores the user in localStorage).

```bash
npm install
npm run dev            # http://localhost:4200
npm run build
npm run uilib:update   # rebuild + repack ../uilib-react and reinstall the .tgz
```
