# Pratigya 2.0

Static event website deployed from main to Vercel. Serve index.html over HTTP for local development.

## Accounts and registration

Firebase project: pratigya-2-0. Email/password and Google sign-in are enabled. Passwords require at least 12 characters, upper and lowercase letters, a number, and a symbol. Authentication uses session persistence. Firebase sends verification and password reset emails. Verified participants can submit teams and view their own registrations in My Account. Payments remain pending committee verification.

Firestore stores profiles under users/{uid} and submissions under users/{uid}/registrations/{id}. firestore.rules is the source copy of the deployed owner-only rules. Participants cannot approve registrations or verify payments. Committee review currently uses the Firebase console; there is no public admin dashboard.

GitHub and Facebook sign-in are not enabled yet: each requires a developer OAuth application and its credentials to be configured in Firebase. Do not put provider client secrets in the website or repository.

## Security headers

vercel.json includes CSP with exact hashes for both inline scripts, frame protection, MIME protection, HSTS, referrer policy, and restricted browser permissions. After changing inline JavaScript, regenerate its SHA-256 hashes in the CSP before deployment. Firebase browser configuration is public; data authorization is enforced by Firebase rules.

## Checks

Checked 11 pages at 320, 768, and 1440 pixels. Verified Firebase signup/sign-in, weak-password rejection, owner isolation, anonymous rejection, and unverified registration denial using disposable accounts, which were removed afterward.

## Brand opening

The opening uses the actual logo extracted from the supplied video. A dark starfield reveal plays once per browser session on the home page, with Skip, Escape and a footer Replay opening control. Deep links and reduced-motion settings bypass it. No audio or video autoplay is required. Run `node scripts/serve.cjs` to preview the site and logo asset locally.
