# Kiritsu CRM: MVP document

## What it is

A free CRM that a small service business runs for itself under its own brand. It began as an internal tool for one cleaning business and is now set up so any business can rebrand it and run its own copy.

It is not a shared online service. There is no central database and no billing. Each business has its own Firebase project, and nobody else holds its customer data.

## Who it's for

Owner-operators of local service businesses, such as cleaning, landscaping, pool care and repairs. They sell by quote, visit on a schedule, and don't need a large sales system.

## What's built

1. **Accounts:** sign in with email and password or Google, and reset a password.
2. **Leads:** add by hand or import a CSV file. Convert a lead to a customer, which also opens a deal in the pipeline.
3. **Connections:** contact details, status, notes and activity, with that customer's deals and jobs.
4. **Pipeline:** a drag-and-drop board. Stages are New, Contacted, Quote Pending, Quote Sent, Negotiation, Won, and Lost / Not Now.
5. **Follow-ups:** a date and note on a deal, listed on the dashboard.
6. **Jobs and visits:** how often, which day and the price per visit. Visits are scheduled, then marked complete.
7. **Branding:** name, logo, colors and footer credit in `brand.json`, with some of it also in Settings.
8. **Privacy:** database rules that let each account reach only its own records.

## Limits

- One login per business.
- No email or text messages are sent.
- Uploading a logo in the app needs Firebase's pay-as-you-go plan. Replacing the logo file does not.

## What's next

In this order:

1. **Website leads:** a contact form on the business's website that adds a lead by itself.
2. **Install on a phone:** add the app to the home screen, for use between visits.
3. **Shared access:** let staff work in the same CRM.
4. **Email follow-ups:** reminders for the owner first, then simple campaigns to customers.

The first two are described in [implementation_plan.md](implementation_plan.md).

## How it's built

- **App:** React, TypeScript and Vite, styled with Tailwind CSS.
- **Data and sign-in:** Firebase Firestore and Firebase Authentication.
- **Hosting:** Firebase Hosting, or any host for static sites.
