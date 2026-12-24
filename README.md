<div align="center">

# Career Map

**Find work that fits the life you want.<br>Five short steps, about a dozen careers, each with pay, outlook and next steps.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![OpenRouter](https://img.shields.io/badge/OpenRouter-free_models_only-D946EF)
![Accounts](https://img.shields.io/badge/Accounts-none-22A06B)

[**Try it**](https://careermap-pearl.vercel.app) · [**What you get**](#what-you-get) · [**How it works**](#how-it-works) · [**Getting started**](#getting-started) · [**Privacy**](#privacy-and-security)

<a href="https://careermap-pearl.vercel.app"><img src="docs/screenshots/home.jpg" width="820" alt="Career Map home screen: Find work that fits the life you want"></a>

*You need a free [OpenRouter key](https://openrouter.ai/keys).*

</div>

---

## About

It's hard to choose a career when you don't know what's out there. Career Map asks what you enjoy, what a good workday looks
like, what you want to earn, how much you'd study and where you'd like to work. An AI model then suggests careers that fit,
and says why.

## What you get

Each suggestion includes:

- **Why it fits** your answers
- **A salary range,** with your target marked on it
- **The job outlook:** growing, steady or declining
- **The education needed** and concrete next steps

| Step | What it asks |
|---|---|
| **1. Interests** | What you're into |
| **2. Workday** | What a good day at work looks like |
| **3. Pay** | Your target, or "flexible", and what else matters |
| **4. Learning** | How far you'd study, and the skills you have |
| **5. Place and notes** | Where you'd work, anything else, and the model to use |

Every list offers 50 options and takes your own words too.

## How it works

```mermaid
flowchart LR
  B["Your browser<br/>Career Map"] -->|"your key + answers"| O["openrouter.ai"]
  O --> F["Free model"]
  F -->|"about 12 careers"| B
```

There is **no backend**. Calls go from your browser straight to OpenRouter, so this app's host never sees your key or your
answers.

1. **Connect.** Your key is checked first, for free, and kept only until you close the tab.
2. **Answer five steps** and choose from the free models available right now.
3. **Get your matches.** The reply is checked, cleaned and shown as cards.

## Getting started

Requires Node.js 20 or later.

```bash
git clone https://github.com/Benjamin-G-Leo/Career_Map.git
cd Career_Map
npm install
npm run dev
```

Open http://localhost:3000, paste a key from https://openrouter.ai/keys and work through the five steps.

Other scripts:

```bash
npm run build   # production build
npm run lint    # ESLint
npx tsc --noEmit  # typecheck
```

## Costs and limits

- Free models are limited to **20 requests per minute**.
- Accounts with under $10 of purchased credits are limited to about **50 requests per day**; accounts above that get about 1,000. The daily cap is per account, not per model. Check OpenRouter's docs for current numbers.
- One search is one request.
- **Web search is the exception to "free":** OpenRouter charges credits for its web plugin even when the model is free. That is why it is an opt-in checkbox.

## Privacy and security

- The key lives in `sessionStorage` only and is sent only to openrouter.ai.
- Nothing is logged or stored by this app.
- Anyone with your key can spend your credits, so use a key with a spending limit and revoke it if it leaks.
- Model replies are treated as untrusted: they are validated and coerced to plain strings, capped at 15 careers, and only `http(s)` source links are kept. Everything is rendered as text, never as HTML.
- Production responses carry a Content-Security-Policy that allows connections only to this site and openrouter.ai, plus `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy: no-referrer` and a restrictive `Permissions-Policy` (see `next.config.ts`).
- The key is validated against OpenRouter's free `/auth/key` endpoint, so a bad key fails before you spend a request.

## Limitations

- Results are AI-generated estimates, **not verified salary or labour-market data**. Without web search the model answers from its own knowledge, which may be out of date.
- Free models vary a lot in quality; small ones may return weaker or malformed answers.
- Results and answers are not saved; refreshing the page clears them.
- There is no automated test suite yet. Behaviour was checked by hand in the browser and with throwaway scripts against mocked and live OpenRouter responses, so a regression could slip through.
- The 50-option lists are English-only and worded for a general audience, so they are a starting point rather than a complete taxonomy of careers.

## Built with

- Next.js (App Router) and React, written in TypeScript
- CSS Modules for styling, with theme colours as CSS variables in `app/globals.css`
- `next/font` for self-hosted fonts
- OpenRouter HTTP API (no SDK)

## Roadmap

- Interactive career map: a node graph with you at the centre and careers sized by fit
- Persist the last results in the tab
- Compare careers side by side and export to PDF
- Follow-up chat about a chosen career
- An automated test suite (unit tests for the OpenRouter client and the wizard)

## Reference

<details>
<summary><b>All features</b></summary>

- **Bring your own key (BYOK):** paste an OpenRouter key; it is used only in your browser.
- **Free models only:** the model list is filtered to `:free` models with zero prompt and completion pricing, and the request code refuses any other model id.
- **Five-step guided flow** with a dotted route that shows your progress and lets you go back:
  1. **Interests:** 50 options, plus an optional free-text box.
  2. **Workday:** 50 options for what a good workday looks like.
  3. **Pay:** a salary slider up to $500,000 plus an amount box up to $10,000,000 (or "flexible"), and 50 "what else matters" options.
  4. **Learning:** 50 education paths and 50 skills.
  5. **Place and notes:** 50 places and 50 personal notes, then the model picker.
- **Your own words everywhere:** every list takes custom entries ("Add your own", or "Something else" for education), so you are never limited to the options shown.
- **Visual results:** career cards with an outlook badge (growing, steady, declining), a salary range bar with your target marked, and expandable next steps and sources.
- **Optional web search:** off by default (see [Costs and limits](#costs-and-limits)).
- **Friendly errors:** clear messages for rate limits (HTTP 429), bad keys and malformed model output (one automatic retry).

</details>

<details>
<summary><b>Technical details</b></summary>

1. You paste your OpenRouter key. It is held in `sessionStorage`, so it disappears when the tab closes.
2. The browser checks the key with `GET https://openrouter.ai/api/v1/auth/key`, which is free, so a bad key fails right away.
3. It calls `GET https://openrouter.ai/api/v1/models` and keeps only free models.
4. You answer the five steps and choose a model.
5. The browser calls `POST https://openrouter.ai/api/v1/chat/completions` directly with a prompt asking for a JSON array of careers.
6. The response is validated and rendered as cards. After the answer arrives, the loading screen stays up two seconds longer (`LOADING_EXTRA_MS` in `app/page.tsx`). Errors skip that wait. The intro length is `INTRO_MS` in `lib/intro.ts`, and the hand-off length is `LEAVE_MS` in the same file; the page timer, the converging stars and the artwork reveal all follow `INTRO_MS`, so changing that one number retimes the whole sequence.

Under the hood (`lib/openrouter.ts`):

- `listFreeModels()` fetches the model list and keeps only ids ending in `:free` with zero pricing.
- `recommend()` refuses any non-`:free` model, sends the profile prompt, extracts the JSON array from the reply, and retries once if the output is malformed. It does not retry rate-limit or auth errors.
- A 429 response becomes a clear message about the free-tier limits.
- `app/page.tsx` holds the app state and moves between phases: connect, wizard, loading and results. The components render each phase.

</details>

<details>
<summary><b>Look and feel: theme, intro and loader</b></summary>

- **Black and pink theme** that follows your system's light or dark setting, with a toggle to override it. Dark mode is near-black with a faint plum cast; selected options, buttons and the progress route glow magenta, with indigo kept as a small accent.
- **Drifting aurora background:** slow glows of magenta, rose and fuchsia over deep black, with a soft ribbon of light, drift behind frosted-glass cards. They shift a little further across the screen at each step. In light mode the black becomes a blush pink.
- **Spinning compass loader** while the model works: a needle spins up and settles while career nodes light up around a dial.
- **Mountains-and-stars intro** every time the site loads (a refresh plays it again), lasting 10 seconds: a few thousand stars scatter across the screen, sweep in along curved paths and assemble into the artwork (sampled from the image itself), while the solid image fades up crisp and clear underneath. On a computer it fills the whole window; on a phone it is centred. When it ends, the artwork dissolves over about 1.3 seconds while the home page fades and rises into place, so there is no hard cut. Skip it with the button, a click, or Enter, Space or Escape (skipping early dissolves from wherever the artwork has got to). With reduced-motion settings the stars are skipped and the artwork is simply shown. The same artwork fills the screen behind the compass on the loading screen. It is magenta in dark mode and deep plum in light mode; the image is a high-resolution alpha mask (`public/mountains.png`, 1464×1248) tinted by the theme. On computer screens it is stretched to the window's shape rather than cropped, so the stars and the quote always stay in view, at the cost of some distortion on very wide windows.
- **Type:** Bricolage Grotesque for headings and Instrument Sans for body text, self-hosted through `next/font`.

</details>

<details>
<summary><b>Accessibility</b></summary>

- Colour contrast was checked for text and buttons in both themes (4.5:1 or better), including the badges and the magenta accents.
- Every input has a label, each screen has one `h1`, and the progress route and option groups are exposed to screen readers.
- `prefers-reduced-motion` turns off the aurora drift, the compass spin, the step slides and the artwork fade.
- The aurora, route and artwork are decorative and hidden from assistive technology, apart from a text description of the artwork.

</details>

<details>
<summary><b>Project structure</b></summary>

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | App state and phases: connect, wizard, loading, results |
| `app/globals.css` | Theme tokens for light and dark mode (colours, aurora strength, artwork colour) |
| `app/layout.tsx` | Fonts and page metadata |
| `next.config.ts` | Security headers and the Content-Security-Policy (production only) |
| `components/` | `ConnectScreen`, `Wizard` (route stepper), `FieldInput`, `MappingLoader` (compass), `ResultCards`, `AuroraBackground`, `MountainArt` (artwork and intro splash), `IntroStars` (the converging-stars canvas), `ThemeToggle`, shared `ui.module.css` |
| `lib/questions.ts` | The five steps with their 50-option lists, and how answers become the model prompt |
| `lib/intro.ts` | The length of the opening animation and of the hand-off into the home page (the numbers that drive the whole sequence) |
| `lib/openrouter.ts` | OpenRouter client: free-model filter, recommendation request, JSON parsing, retry, rate-limit handling |
| `public/mountains.png` | The mountains-and-stars artwork as a high-resolution transparent mask (the colour comes from the theme) |
| `graphify-out/` | Generated knowledge graph of this codebase (see below) |

</details>

<details>
<summary><b>Deployment</b></summary>

The app is fully client-side, so it deploys as a standard Next.js project with no environment variables. It is hosted on Vercel at https://careermap-pearl.vercel.app, and every push to `main` redeploys automatically. To host your own copy, import the GitHub repo on Vercel and accept the defaults.

</details>

<details>
<summary><b>Codebase knowledge graph</b></summary>

`graphify-out/` contains a knowledge graph of this repository generated with [graphify](https://github.com/safishamsi/graphify): `GRAPH_REPORT.md` (plain-language summary), `graph.json` (queryable graph). Regenerate it after big changes with `/graphify . --update`.

</details>

---

<sub>Built by [Ben Gary Leo](https://github.com/Benjamin-G-Leo) · [More projects](https://personal-website-ben-c6ea.vercel.app)</sub>
