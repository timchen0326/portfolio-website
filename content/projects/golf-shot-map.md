---
title: "Golf Shot Map"
category: "Engineering"
date: "2026-12-04"
summary: "Every golf round I track on my Garmin, hole by hole, with each shot drawn on a satellite map. It updates itself after I finish a round."
tags: ["JavaScript", "Python", "Leaflet", "GitHub Actions", "Cloudflare Workers"]
featured: true
order: 2
links: [{"label": "Live site", "href": "https://timchen0326.github.io/golf-shot-map/"}, {"label": "Code", "href": "https://github.com/timchen0326/golf-shot-map"}]
---

## Why I built it

My watch records where I hit each shot, but I wanted to look back at a whole round on a map and see how far I really hit each club.

## What it does

- **Round view.** An 18-hole scorecard next to a satellite map. Pick a hole to see each shot as a numbered line from where I hit it to where it landed, colored by club.
- **Clubs.** A chart of the typical distance range for each club, with notes on clubs that overlap and gaps between them, then a page per club with distances and misses.
- **Course previews.** Each round's card shows a spinning 3D model of one hole on the course, built from real elevation data with satellite imagery on top.

## How it works

Finishing a round sets off the whole chain:

1. The watch syncs to Garmin Connect, which passes the activity to Strava.
2. A Strava webhook reaches a small relay on a Cloudflare Worker, which starts a GitHub Action.
3. A Python script checks Garmin for a new scorecard and turns it into one small JSON file per round.
4. The Action publishes the updated site to GitHub Pages. If there's no new round, it stops without deploying.

The site itself is plain HTML, JavaScript and Leaflet, with no build step.

## Design choices

- **Event-driven updates.** The site updates only when there's a new activity, so there's no scheduled job checking for rounds that don't exist.
- **Full swings only.** Club distances leave out chips, recoveries, bunker shots and partial swings, which would otherwise drag the numbers down.
- **Room for corrections.** Recent rounds are downloaded again for a few days, so edits I make in the Garmin app still get picked up.
