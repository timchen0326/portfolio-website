---
title: "Garmin Connect IQ apps and watch faces"
category: "Engineering"
date: "2026-11-30"
summary: "Watch apps in Monkey C for sports my Garmin doesn't track, plus watch faces fed by a Strava relay running on Cloudflare Workers."
tags: ["Monkey C", "Connect IQ", "Cloudflare Workers", "Strava API", "GitHub Actions"]
featured: true
order: 1
links: [{"label": "Code", "href": "https://github.com/timchen0326/garmin-apps"}]
---

## Why I built it

My Garmin Approach S62 is a golf watch. It doesn't track bouldering, badminton or a range session out of the box, so those workouts either went unrecorded or landed in Garmin Connect as a generic "Other" activity. I wanted every session saved under the right sport, with heart rate, so my training history would be complete.

## Sport apps

Three small Connect IQ apps each record a real FIT activity, so they sync to Garmin Connect and Strava like a native workout.

| App | Saves as | Tracks |
|---|---|---|
| Bouldering | Bouldering | Heart rate, time, calories |
| Badminton | Badminton | Heart rate, time, calories |
| GolfRange | Golf | Swing count, heart rate, time |

GolfRange detects swings from the accelerometer and lets you correct the count by hand, because a practice waggle shouldn't count as a shot.

## Watch faces

- **Athlete** shows how long it's been since my last basketball, golf, badminton, bouldering or gym session. The watch can't call Strava itself, so it asks a small relay running on a Cloudflare Worker.
- **AthleteHeat, AthleteHeatLite and AthleteRings** are variants that share code from a common module.
- **Orrery** is a standalone face.

## Fixing the data after the fact

- **BasketballFix** retags vívosmart "Other" sessions as basketball in both Garmin Connect and Strava. It runs from a GitHub Action, triggered by a Strava webhook relay.
- `Tools/fit_sport.py` rewrites the sport type inside an exported FIT file.

## What I learned

- Writing for a device with tight memory and a 3.0 Connect IQ API level: no room for heavy libraries, and every layout has to fit a round 260×260 screen.
- Keeping secrets out of a public repo: relay URLs and keys live in gitignored `Credentials.mc` files, with `.example` templates checked in.
- Using a serverless relay as the bridge between a constrained client and third-party APIs.
