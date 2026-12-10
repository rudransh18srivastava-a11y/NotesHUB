# NotesHub

NotesHub is a Firebase-powered student notes-sharing website.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Add your Firebase web configuration values to `.env`, then run:

```bash
npm run build
```

## Deploy to Vercel

1. Import this GitHub repository at https://vercel.com/new.
2. Select the Vite framework preset.
3. Add all `VITE_FIREBASE_*` variables from `.env.example`.
4. Deploy.
5. Add the Vercel domain to Firebase Authentication → Settings → Authorized domains.

## Firebase

Enable Email/Password and Google authentication, create Firestore and Storage, then deploy the included rules:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules,storage
```
