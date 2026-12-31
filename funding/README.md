# EduGM Funding Portal

Private admin-only funding records module for the EduGM website.

## Features
- Admin-only email/password sign-in.
- Create funding campaigns and INR targets.
- Manually record investor details and funding entries.
- Funding types: equity, loan, donation/contribution.
- Equity percentage is recorded only for equity entries.
- Upload signed PDF agreements to a private Supabase Storage bucket.
- Signed document links expire after 60 seconds.
- Investor names, amounts, contact details and documents are not publicly listed.

## Supabase setup
1. Use your EduGM Supabase project.
2. Run the complete schema.sql file in Supabase SQL Editor.
3. In Authentication > Users, create the administrator account. Disable public sign-ups in Authentication settings.
4. Copy that user's UUID.
5. In SQL Editor run: insert into public.funding_admins(user_id) values ('PASTE-ADMIN-USER-UUID');
6. Copy the project URL and publishable key (or legacy anon key) from Project Settings > API.
7. Put those values in config.js. The publishable/anon key is intended to be visible in browser code. Never use a service-role key here.

## GitHub deployment
The module is in funding/ and does not replace the blog homepage.
- If the repository is published at the root of a GitHub Pages site, open /funding/.
- If the project is deployed under a repository subpath, open the repository base URL followed by /funding/, e.g. https://OWNER.github.io/REPOSITORY/funding/.
- If your deployment publishes only the Vite dist directory, include the funding folder in the published output root as part of the deployment workflow.

## Security
- Keep Row Level Security enabled on every funding table.
- Keep the funding-agreements Storage bucket private.
- Never commit a service-role key, private API key, signed agreement or investor data to GitHub.
- Only add trusted administrator UUIDs to funding_admins.
- Use strong unique passwords and MFA where available.
- Reconcile every recorded entry against bank/payment records.

## Legal and operational note
This is an internal record-keeping tool, not a payment gateway, securities offer, investment solicitation or legal agreement generator. Recording a percentage does not itself create valid equity ownership. Before accepting equity, loans or public contributions, have the structure and documents reviewed by a qualified Indian CA, CS or lawyer. Check applicable company, securities, deposit, tax and foreign-contribution rules for the actual entity and funding model.
