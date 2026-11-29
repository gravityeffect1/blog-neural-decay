# Neural Decay guest comments

The existing GitHub comments remain the fallback until you configure the custom service. The guest form requires no account and no email. A nickname and comment are stored in Cloudflare D1; public display requires approval. Turnstile protects submissions from automated spam. The site uses textContent for public comments, parameterized SQL, size validation and a fixed allowed origin. The public endpoint accepts only GET/POST/OPTIONS for /comments. CORS is not authentication; Turnstile and moderation are the main safeguards.

## Deploy once

1. Create a Cloudflare account and install Node.js if necessary. Clone this repo and cd comments-backend.
2. Run `npx wrangler login` and `npx wrangler d1 create neural-decay-comments`.
3. Paste the returned database_id into wrangler.toml.
4. Run `npx wrangler d1 execute neural-decay-comments --remote --file=schema.sql`.
5. In Cloudflare dashboard > Turnstile, add a Managed widget for hostname gravityeffect1.github.io. Copy its public site key. Keep the secret private.
6. Run `npx wrangler secret put TURNSTILE_SECRET` and paste the secret when prompted. If Wrangler requires initial deployment first, run step 7, then repeat step 6.
7. Run `npx wrangler deploy`. Copy the HTTPS workers.dev URL from the output.
8. Edit the public endpoint and siteKey values at the top of ../guest-comments.js. Commit and push. The blog switches to the guest form automatically.

## Moderate

In Cloudflare D1 Studio or wrangler, inspect pending submissions:
```sql
SELECT id, post_id, author, body, created_at FROM comments WHERE approved=0 ORDER BY created_at DESC;
```
Approve a specific row:
```sql
UPDATE comments SET approved=1 WHERE id='PASTE_EXACT_ID';
```
Delete spam or abusive comments:
```sql
DELETE FROM comments WHERE id='PASTE_EXACT_ID';
```
Do not paste untrusted comment content into SQL. Only substitute the UUID.

## Before launch

Test a valid guest comment, invalid challenge, malformed request, two distinct posts, approval, and display of HTML-like text as text. Check Cloudflare terms, quotas and privacy disclosures, including Turnstile. Consider application-level rate limits if abuse appears. No historical comments are migrated automatically. Never commit the Turnstile secret. Public data includes nickname, comment and date only; the application does not collect email or save IP addresses, but Cloudflare may process network information. Public comments are limited to the newest 100 per article.
