# SVR → TFU Move Tracker (list-advance)

Live tracker for Kingdom **2362** Prime movers who should leave **SVR** for **TFU**.

Uses the MightPulse / Kingshot Stats API to check current alliance membership.

## Statuses

| Status | Meaning |
|--------|---------|
| Yet to move to TFU | Still on the SVR roster |
| Moved to TFU | Found on the TFU roster |
| Not found | Not on SVR or TFU |

## Deploy on Vercel

1. Import this repo in [Vercel](https://vercel.com).
2. Add environment variable:
   - `KINGSHOT_API_KEY` = your `kss_…` key
3. Deploy.
4. Open the site root (serves the tracker).

Optional: `KINGSHOT_API_BASE_URL` (defaults to `https://api.mightpulse.com/v1`).

## API

`GET /api/move-tracker` — JSON status for all expected movers.
