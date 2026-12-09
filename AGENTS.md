# bookista.sa

Hosted on AWS Amplify Hosting (account "Bookista", region eu-west-3), built from the `main`
branch of this repo. Every push to `main` publishes the site. Build settings are in
`amplify.yml`; the server build target is Nitro's `aws_amplify` preset.

- Database: Supabase project `bookista-website` (org "Bookista").
- AI (feedback polish) uses Claude on Amazon Bedrock; voice notes use Amazon Transcribe;
  notification emails use Amazon SES. See `src/lib/aws.server.ts`. AWS access comes from
  the Amplify compute role, not from keys.
- Server settings (Supabase keys, bucket name, sender) are Amplify environment variables
  and are written into the server build by `vite.config.ts`. Never prefix secrets with VITE_.
- Images and fonts live in `public/__l5e/assets-v1/...` (same paths the Lovable version used).

- Display client logos in a static, wrapping layout with uniform slots so all brands remain visible without animation gaps in either language.
- Mount consent and advertising measurement once in the root layout so all existing and future routes share privacy controls.
- Keep LinkedIn in an opaque-origin sandbox, send only sanitized page URLs after advertising permission, and remove the frame on withdrawal so vendor code cannot inspect forms or continue running after rejection.
- Keep form logic that stores answers, sends notification email or calls AI in `*.server.ts` helpers loaded inside server-function handlers, so keys and privileged database access never reach the browser.
- Keep the /feedback language default (a `beforeLoad` redirect that adds `lang=en`) and its motion CSS (`src/styles/feedback.css`, linked from the route head) inside that route, so shared language handling and other pages stay untouched.
