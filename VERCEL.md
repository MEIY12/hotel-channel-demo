# Vercel: hotel-channel-demo.vercel.app

This app is tied to the Contentful space **SETF Omnichannel** (`efbak8cbxpwu`). Asset URLs on the live site use `images.ctfassets.net/efbak8cbxpwu/…`.

Default brand entry: **`HIEwPR99qlEPlqCotuTNR`** (`hotelProperty`, `propertyName`: Southeast Toyota Finance).

Portal card imagery is synced from the **SETF Support Portal** space (`o4fd3vibsbrz`) — Toyotathon, holiday sales, and lease articles — into `efbak8cbxpwu` so the customer portal matches the support demo.

## Required environment variables

Set these in the Vercel project → **Settings → Environment Variables** (Production, Preview, Development):

| Variable | Value |
|----------|--------|
| `NEXT_PUBLIC_CONTENTFUL_SPACE_ID` | `efbak8cbxpwu` |
| `NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN` | Delivery API token for **this space** (from Contentful → Settings → API keys) |
| `NEXT_PUBLIC_CONTENTFUL_ENVIRONMENT` | `master` |
| `NEXT_PUBLIC_CONTENTFUL_DEFAULT_ENTRY_ID` | `HIEwPR99qlEPlqCotuTNR` |

## Recommended (avoids wrong-brand / preview issues)

| Variable | Value |
|----------|--------|
| `NEXT_PUBLIC_CONTENTFUL_PREVIEW` | `false` |
| `CONTENTFUL_USE_PREVIEW_API` | `false` |

Remove or replace any **legacy** preview token from another space (e.g. Jabil / Banco Marco demos). A mismatched `NEXT_PUBLIC_CONTENTFUL_PREVIEW_TOKEN` with `NEXT_PUBLIC_CONTENTFUL_PREVIEW=true` used to route fetches through `preview.contentful.com` and break SSR; live preview could also replace page data with whatever entry was open in another Contentful space.

## Optional: Contentful Live Preview

1. Use a **Preview API token** from space `efbak8cbxpwu` only.
2. Set `NEXT_PUBLIC_CONTENTFUL_PREVIEW=true`.
3. Open the app with **`?preview=1`** (and optional `&id=HIEwPR99qlEPlqCotuTNR`).
4. Configure Contentful preview URL to match, e.g. `https://hotel-channel-demo.vercel.app/?preview=1&channel=ota&id={entry.sys.id}`.

Do **not** enable live preview on the base URL without `?preview=1`.

## Deploy

After merging SETF UI changes, trigger a **Redeploy** on Vercel so production picks up the Customer Portal and CMS-driven copy (not the old Jabil override build).

## Test URLs

- Corporate: `https://hotel-channel-demo.vercel.app/`
- Customer portal: `https://hotel-channel-demo.vercel.app/?channel=ota`
- Pinned entry: `https://hotel-channel-demo.vercel.app/?channel=ota&id=HIEwPR99qlEPlqCotuTNR`