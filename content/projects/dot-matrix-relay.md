---
title: "Dot Matrix relay"
category: "Engineering"
date: "2026-11-25"
summary: "A free, self-hosted Cloudflare Worker that gives a Garmin watch face your next calendar event and latest Strava activity, without storing anything."
tags: ["JavaScript", "Cloudflare Workers", "iCal", "Strava API", "OAuth"]
featured: true
order: 2
links: [{"label": "Code", "href": "https://github.com/timchen0326/dot-matrix-relay"}]
---

## The problem

The Dot Matrix watch face shows your next calendar event and your newest Strava activity. A watch can't parse calendar files or talk to Strava directly, so it needs something in the middle. I didn't want to run a server that holds other people's calendar links and API keys.

## The design

Each user deploys their own copy of the relay to a free Cloudflare account, with one click or with `wrangler deploy`. The watch POSTs its settings to the relay, and the relay fetches and trims the data down to what fits on the face.

- **No storage.** There's no database and no logs of links or keys. The relay only works with what the watch sends it on each request.
- **Calendar parsing.** `calendar.js` reads iCal feeds, including time zones, repeating events, edited occurrences and cancellations.
- **Guided setup.** Opening the relay in a browser shows a setup page, and `/strava` walks you through getting a Client ID, Client Secret and refresh token.
- **Clear errors on the watch.** Problems show up on the face itself, such as "add your relay in settings" or "Strava error 401", so users can fix them without logs.

## Cost

Free. Cloudflare's free plan allows 100,000 requests a day, and a watch makes about 100.

## What I learned

- Handling the messy edges of iCal: recurrence rules, exceptions and time zones are where most of the bugs were.
- Designing for people who aren't developers: the deploy button, the setup page and plain-language errors on the face matter as much as the code.
- Privacy by architecture: since each user hosts their own relay, nobody else's data ever passes through me.
