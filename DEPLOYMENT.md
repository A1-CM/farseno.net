# Farseno production deployment

The GitHub Actions workflows deploy this Laravel application to `https://farseno.net` through the cPanel deployment scripts in `A1-CM/.github`. Both workflows are pinned to toolkit revision `146997b01d2b6ed030fe1e0f2345fb96e4466137` and use the GitHub Actions environment named `production`.

## GitHub environment setup

Create the `production` environment in the repository settings. Add the following environment variables there:

| Variable | Purpose |
| --- | --- |
| `CPANEL_HOST` | cPanel host name |
| `CPANEL_USERNAME` | cPanel account username |
| `CPANEL_HOME` | Absolute cPanel home directory |
| `CPANEL_DOMAIN` | `farseno.net` |
| `CPANEL_PUBLIC_DIR` | `auto`, or the domain document root relative to the cPanel home |
| `CPANEL_DB_NAME` | Production database name in cPanel |
| `CPANEL_DB_USER` | Production database user in cPanel |
| `DB_HOST` | Production database host |
| `DB_PORT` | Production database port, usually `3306` for MySQL |
| `MAIL_PORT` | Production SMTP port |
| `MAIL_SCHEME` | SMTP transport scheme supported by the host, commonly `tls` or `ssl` |
| `CPANEL_HEALTH_PATH` | Optional health path; defaults to `/up` |

Add these environment secrets:

| Secret | Purpose |
| --- | --- |
| `CPANEL_API_TOKEN` | cPanel API token with the required deployment permissions |
| `MAIL_HOST` | SMTP server host |
| `APP_ENV_EXTRA` | Multiline production Laravel settings not passed as dedicated workflow values |

`APP_ENV_EXTRA` should contain the generated production `APP_KEY`, `APP_ENV=production`, `APP_DEBUG=false`, `DB_PASSWORD`, SMTP username/password and sender address, and the Google OAuth client values when Google sign-in is enabled. Add `GROQ_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, and `TURNSTILE_HOSTNAME=farseno.net` there when configuring those services. `GROQ_CHAT_MODEL` is an optional model override. Keep `APP_ENV_EXTRA` and all API/secret keys in GitHub secrets; do not commit them. The Google callback URL is `https://farseno.net/auth/google/callback`.

Create a Cloudflare Turnstile widget for `farseno.net` and configure its site key and secret in the `production` GitHub environment. Contact submissions require successful server-side token verification whenever both keys are configured. Without both keys, the widget remains off. Add a Groq API key to enable the public assistant; it only answers from approved public Farseno information and does not access workspace records. The assistant icon is coded into the site frontend.

Set the cPanel application to PHP 8.4 as well. The build workflow uses PHP 8.4 and Composer, and the project requires PHP `~8.4.1`. Confirm the cPanel web runtime and command-line PHP both use a compatible 8.4 release with the Laravel-required extensions enabled.

## Deploy and rollback

- A push to `main` starts `.github/workflows/deploy-cpanel.yml`.
- A manual deploy can choose the public document directory. Leave it as `auto` unless the cPanel domain maps to a known directory.
- The workflow builds Vite assets, installs production Composer dependencies, and calls the pinned cPanel deployment script.
- `.github/workflows/rollback-cpanel.yml` restores one of the retained releases. Run it manually from Actions and choose how many releases to go back.
- Configure environment protection/review rules on GitHub's `production` environment before enabling unattended production deployments.

For local or staging demonstration data, run `php artisan db:seed --class=FarsenoDemoSeeder` after migrations. It creates an isolated sample organization with fictional locations, observations, climate measurements, draft forecast records, and events. It does not create a login account or password. The public site also includes clearly labeled illustrative records; neither set represents live weather data.

## Before opening public registration or billing

- Keep `FARSENO_REGISTRATION_ENABLED=false` until approved privacy and terms text is published and account onboarding is ready.
- Configure and verify Google OAuth credentials before enabling the Google button.
- Configure database credentials, backups, and SMTP delivery in the `production` environment. Contact form submissions are stored in the application database.
- Confirm the launch plans, plan limits, payment provider, and merchant credentials before enabling checkout. Prices are deliberately not hard-coded.
- Publish approved blog content and attributable testimonials only after editorial/customer approval. The site currently displays honest empty states.
- Review the privacy notice, terms, cookie behavior, and production health endpoint before advertising the service publicly.

Workflow files:

- `.github/workflows/deploy-cpanel.yml`
- `.github/workflows/rollback-cpanel.yml`
