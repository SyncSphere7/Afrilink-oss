# AfriLink OSS — Documentation Website

## Project Overview

A professional documentation and showcase website for the `afrilink-oss` open-source SDK — a unified payment SDK that connects African mobile money networks into one consistent developer interface.

GitHub: https://github.com/SyncSphere7/Afrilink-oss

## Tech Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Express.js (serving frontend static assets)
- **Routing**: wouter
- **SDK**: Pure JavaScript CommonJS module (Node.js, no framework)

## Project Structure

```
├── src/                          # The afrilink-oss SDK source
│   ├── providers/
│   │   ├── mtn.js               # MTN MoMo (OAuth2, UUID v4)
│   │   ├── mpesa.js             # M-Pesa Daraja (STK Push, B2C)
│   │   ├── airtel.js            # Airtel Money (OAuth2, X-Country headers)
│   │   ├── orange.js            # Orange Money (Web Payment API)
│   │   ├── vodacom.js           # Vodacom M-Pesa (skeleton)
│   │   └── wave.js              # Wave (Bearer API key, checkout sessions)
│   ├── core/
│   │   ├── client.js            # Factory pattern with validation
│   │   ├── webhooks.js          # Webhook normalization
│   │   └── errors.js            # Custom error classes
│   ├── examples/                # Working code examples
│   ├── tests/                   # Jest tests (mocked axios)
│   └── index.js                 # SDK entry point
├── client/src/
│   ├── pages/
│   │   ├── home.tsx             # Landing: hero, providers table, sandbox keys, countries, roadmap, contributing, community
│   │   ├── docs.tsx             # Full API reference with all 6 providers' env vars
│   │   ├── providers.tsx        # Per-provider details with method status
│   │   ├── webhooks.tsx         # Webhook parsing documentation
│   │   ├── examples.tsx         # Code examples by provider
│   │   ├── roadmap.tsx          # Project roadmap with 5 phases and progress bar
│   │   └── contributing.tsx     # Contributing guide, provider template, code standards
│   ├── components/
│   │   ├── app-sidebar.tsx      # Navigation sidebar with AfriLink logo (7 nav items + resources)
│   │   └── code-block.tsx       # Syntax-highlighted code blocks with copy
│   └── App.tsx                  # Root with sidebar layout + theme toggle
├── .env.example                  # All provider env vars documented
└── README.md                    # Full npm package documentation
```

## SDK Features

- **6 providers**: MTN MoMo, M-Pesa, Airtel Money, Orange Money, Vodacom, Wave
- **4 unified methods**: collect(), disburse(), balance(), verify()
- **Auto token refresh**: OAuth2 tokens cached in memory with expiry
- **Webhook parsing**: Normalize MTN, M-Pesa, Airtel payloads to one format
- **Validation**: Provider-country map enforced on init with clear errors
- **Error classes**: AuthError, NetworkError, ValidationError, ProviderError

## Brand Colors (AfriLink OSS)

- Primary (navy): HSL 211 52% 23%
- Accent (orange): HSL 22 80% 58%
- Sidebar: dark navy background with orange highlights

## Routes

- `/` — Home/Landing page (providers, sandbox keys, countries, roadmap, contributing, community)
- `/docs` — API reference documentation (all 6 providers' env vars)
- `/providers` — Per-provider detail pages
- `/webhooks` — Webhook parsing guide
- `/examples` — Code examples by provider
- `/roadmap` — Project roadmap with 5 phases and progress tracking
- `/contributing` — Contributing guide with provider template and code standards

## Running Tests

```bash
npx jest src/tests/
```
