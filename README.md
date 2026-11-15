# AIZone

Static site (Eleventy) with a browser admin (Sveltia CMS). All content lives in `/content` as plain files; the build turns it into static HTML in `/_site`.

## Renaming the site

The name lives in one place: `content/settings.yml` (`name`, `url`, `tagline`), also editable in the admin under Beállítások. Page titles, the header, the footer and the structured data all read it from there. After a rename, also replace `src/assets/og.png` (the share image has the name drawn into it) and check the wording of `content/pages/modszertan.md`.

## Run it locally

```
npm install
npm run dev      # http://localhost:8080, rebuilds on change
npm run build    # production build into _site/
npm run check    # after a build: broken links, missing SEO tags, duplicate titles, example/placeholder mismatches
```

Needs Node 20 or newer.

## Where things are

| Path | What |
|---|---|
| `content/prompts/*.yml` | One file per prompt. `[UPPERCASE]` placeholders in the prompt text become the fill-in fields. |
| `content/categories/`, `content/tools/` | Topic pages and AI tool hub pages. A topic or tool with no prompts is not built. |
| `content/workflows/` | Multi-step workflows. |
| `content/updates/*.md` | AI model news ("AI frissítések"): date, vendor, feature list, sources. Newest first. |
| `content/pages/*.md` | Static pages. `draft: true` keeps a page offline. |
| `content/ads/*.yml` | Ads (see below). |
| `content/settings.yml` | Site name, URL, featured prompt, consent bar, `<head>` code, ads.txt. |
| `src/` | Templates, CSS, JS, admin panel. |
| `lib/content.js` | Content loader and the list of ad slots. |

## Deploy (Cloudflare Pages)

1. Push this folder to a GitHub repository.
2. In Cloudflare, create a Pages project from that repository. Build command `npm run build`, output directory `_site`, environment variable `NODE_VERSION=22`.
3. Point the domain at the project.

Every push, including every save from the admin panel, rebuilds and publishes the site in about a minute.

## Admin panel (`/admin/`)

The admin is Sveltia CMS. It signs in with GitHub and commits changes to the repository.

1. Deploy the sign-in helper: https://github.com/sveltia/sveltia-cms-auth (one-click deploy to Cloudflare Workers).
2. Create a GitHub OAuth App (GitHub > Settings > Developer settings). Callback URL: `<worker URL>/callback`.
3. Add `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `ALLOWED_DOMAINS` (your domain) to the worker's variables.
4. In `src/admin/config.yml`, set `repo` and `base_url` (the worker URL).

Only GitHub accounts with write access to the repository can log in. To try the admin without any of this, run `npm run dev`, open `/admin/` in Chrome or Edge, and choose "Work with Local Repository".

## Ad manager

Admin > Hirdetések. Each ad has:

- **Slot**: header_below, home_mid, list_top, list_inline, prompt_after, content_bottom, footer_above, sidebar_bottom (promo card at the bottom of the left menu), rail (right-hand column on wide screens).
- **Type**: native banner (image, headline, text, link, button) or code (any HTML/script, e.g. a Google ad unit).
- **Targeting**: page types and, optionally, topics.
- **Schedule**: start and end date, checked in the visitor's browser, so no rebuild is needed when a campaign starts or ends.
- **Weight**: if several ads share a slot, one is picked per page view, weighted.
- **Consent**: code ads load only after the visitor accepts the consent bar, unless you switch that off for the ad.

A slot with no active ad produces no HTML at all. External banner links get `rel="sponsored"` automatically.

For Google AdSense: paste the loader script into Beállítások > "Kód a head részbe", fill in ads.txt in the same place, and create one code ad per ad unit. If you use Google's own consent message (AdSense > Privacy & messaging), set `requires_consent` to false on those ads and turn off the built-in consent bar, so visitors are not asked twice.

## Writing prompts

Each prompt should have: a summary of 120 to 155 characters, an example input for every placeholder, a real example output with the model named, a "why it works" note and at least one pitfall. `npm run check` fails when an example field does not match a placeholder.

## Features for visitors

- **Instant search** in the top bar (press `/`), plus filters in the library.
- **Fill-in tool** on every prompt: fields are remembered in the visitor's browser, quick modifiers ("Rövidebben", "Táblázatban", …) append extra instructions, and "Link másolása" creates a link that opens with the fields filled in.
- **Prompt építő** (`/prompt-epito/`): builds a prompt from a task, context, format and rules.
- **Saved and recently viewed prompts** in the right rail, **random prompt** in the menu.
- **News ticker** under the top bar, fed by `content/updates`.

Everything runs in the browser; there is no server and nothing the visitor types is sent anywhere.

## Sample images for image prompts

Image prompts (topic "Képgenerálás") show a gallery when the prompt has images. Run the prompt in the tool, then in the admin open the prompt and add the files under "Mintaképek" with the tool name (for example "Midjourney V8.2"). Square images around 1024 px work best.

## Before launch

- Fill in and un-draft `impresszum`, `adatvedelem` and `rolunk` in `content/pages/`.
- Set the repo and auth URL in `src/admin/config.yml`.
- Re-run the example prompts in the tools you name and replace any example output that no longer matches.
