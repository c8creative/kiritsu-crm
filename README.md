# Kiritsu CRM

A simple CRM for small service businesses. It keeps track of leads, customers, quotes, follow-ups and recurring jobs.

It's free to use and made to be rebranded. Each business runs its own copy, with its own name, logo, colors and database.

**Status:** beta. Built for one login per business.

## What it does

- **Leads:** add them by hand or import a CSV file, then convert a lead to a customer in one click.
- **Pipeline:** drag deals from New to Won.
- **Connections:** customers, with their deals, jobs and activity in one place.
- **Jobs:** recurring work, with visits you schedule and mark complete.
- **Dashboard:** follow-ups and new leads that need attention.

## Make it yours

Change `brand.json` and replace two pictures:

| What | Where |
| --- | --- |
| App name, company name, sign-up message | `brand.json` |
| Colors for buttons, sidebar and background | `brand.json` |
| Logo | `public/logo.png` |
| Browser tab icon | `public/favicon.png` |
| Footer credit | `brand.json` (leave `text` empty to remove it) |

Pick dark colors for `primary` and `sidebar`, because the text on them is white or light gray.

The company name, logo and sidebar colors can also be changed later in the app, under Settings. Those apply after signing in. The sign-in page always uses `brand.json` and the two pictures.

## Set it up

You need [Node.js](https://nodejs.org) 20.19 or newer (22.12 or newer on version 22) and a free [Firebase](https://console.firebase.google.com) account.

**1. Create the Firebase project**

1. Create a project, then add a **Web app** to it.
2. Under **Authentication**, turn on **Email/Password**. Turn on **Google** too if you want that button to work.
3. Under **Firestore Database**, create a database in production mode.

**2. Connect the app**

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` with the values from Firebase, under **Project settings > General > Your apps**.

**3. Put your data rules in place**

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore
```

`firebase use --add` asks which project to use. Pick yours and name it `default`. The last command publishes `firestore.rules`, which lets each account see only its own records. **Don't skip it, or add real customers before it's done.**

**4. Try it on your computer**

```bash
npm run dev
```

**5. Put it online**

```bash
npm run build
firebase deploy --only hosting
```

**6. Close sign-ups**

After you create your own account, go to **Authentication > Settings > User actions** in Firebase and turn off **Enable create (sign-up)**. Otherwise anyone who finds the address can make an account in your copy. They would see an empty CRM, not your data.

## Good to know

- **Uploading a logo in Settings** needs Firebase Storage, which requires Firebase's pay-as-you-go plan. To stay on the free plan, replace `public/logo.png` instead. If you do use Storage, run `firebase deploy --only storage` to publish its rules.
- **One login per business.** Records belong to the account that created them, so a second login starts with an empty CRM.
- **The email notifications switch** in Settings is saved, but nothing sends email yet.

## Plans

See [docs/mvp_document.md](docs/mvp_document.md) for what's built and what's next.

## License

[MIT](LICENSE). You can use, change, rebrand and sell it, as long as the copyright notice stays with the code. Parts come from other projects, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Made by [c8 creative](https://c8creates.com).
