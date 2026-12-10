# NotesHub

A modern student notes-sharing application built with React, Vite, TypeScript, Tailwind CSS, and Firebase.

## Features

- Firebase email/password and Google authentication
- Password reset
- Student profiles
- PDF uploads with progress and validation
- Search, subject, semester, category, and popularity filters
- PDF preview and download counters
- Likes, bookmarks, reporting, and related resource-ready data model
- Pending/approved material moderation and admin dashboard
- Responsive desktop sidebar and mobile navigation

## Setup

### 1. Install

```bash
npm install
```

### 2. Configure Firebase

1. Create a Firebase project.
2. Enable Authentication > Email/Password and Google providers.
3. Create a Cloud Firestore database.
4. Enable Firebase Storage.
5. Copy `.env.example` to `.env` and add your Firebase web app values.

```bash
cp .env.example .env
```

### 3. Deploy rules

Install the Firebase CLI and log in:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules,storage
```

Set an admin by updating the target user's document in `users/{uid}` in Firestore: set `role` to `admin`. Create the admin server-side or via the Firebase console, never through untrusted client code.

### 4. Run

```bash
npm run dev
```

Build verification:

```bash
npm run build
```

## Firestore collections

- `users/{uid}` — profile and role
- `materials/{materialId}` — metadata and file URL
- `bookmarks/{uid_materialId}` — saved resources
- `reports/{reportId}` — moderation reports

## Vercel deployment

1. Push this repository to GitHub.
2. Import it into Vercel.
3. Set the `VITE_FIREBASE_*` environment variables from `.env.example`.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Add the Vercel domain to Firebase Authentication authorized domains.

## Security

- Firebase credentials are public web configuration values, not secret credentials.
- Storage writes require authentication, PDF content type, and a 20 MB maximum.
- Upload metadata begins in `pending` status.
- Users may modify their own profile and materials; administrators require a role document and are additionally protected by rules.
