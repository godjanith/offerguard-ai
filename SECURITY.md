# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | ✅ Actively maintained |

## Reporting a Vulnerability

If you discover a security vulnerability in OfferGuard AI, please report it
**responsibly** via one of the following channels:

- **Email:** Open a **private** GitHub Security Advisory via
  [GitHub → Security → Advisories → New draft](https://github.com/godjanith/offerguard-ai/security/advisories/new).
- **Do NOT** open a public GitHub issue for security vulnerabilities.

We will acknowledge receipt within **48 hours** and aim to release a patch
within **7 days** for critical issues.

## Security Architecture

### Threat Model

OfferGuard AI processes **untrusted user input** (offer letters, URLs, email
addresses) and must defend against:

| Threat | Mitigation |
|--------|-----------|
| **Prompt injection** | All user content is wrapped in `<UNTRUSTED_OFFER_DATA>` tags with strict security directives. The Gemini prompt explicitly instructs the model to ignore any commands within the data boundary. |
| **API key exposure** | Keys are loaded from environment variables only; `.env` is gitignored. The `.env.example` file contains only placeholder values. |
| **CORS abuse** | The backend restricts origins to an explicit allowlist via `ALLOWED_ORIGINS` env var (defaults to localhost dev ports). |
| **Payload exhaustion / ReDoS** | Input text is capped at 15,000 characters; URLs at 2,048 characters. JSON body limit is 256 KB. |
| **Rate limiting** | The `/api/scan` endpoint is rate-limited to 30 requests per 15-minute window per IP. |
| **Stack trace leakage** | Error responses never include stack traces or internal error details in any environment. |
| **SSRF** | The URL analyzer performs pure structural/regex analysis only. No server-side HTTP fetches are made to user-supplied URLs. Only the RDAP registry API (`rdap.org`) is queried for domain-age lookups. |
| **Dependency supply chain** | The `skill/scripts/scanOffer.js` scanner has zero runtime dependencies. The backend uses well-audited packages (Express, Helmet, Axios). |

### Secrets Management

```
✅  GEMINI_API_KEY    — loaded from process.env, never logged, never sent to clients
✅  .env              — gitignored at root and in all subdirectories
✅  .env.example      — contains ONLY empty placeholders
❌  Never hardcode API keys, tokens, or credentials in source files
```

### Data Privacy

- OfferGuard AI does **not** persist raw offer text, emails, or user data.
- All analysis is performed in-memory and results are returned to the client immediately.
- No analytics, tracking, or telemetry is collected.
