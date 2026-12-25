---
title: "Software development at ElectionBuddy"
category: "Work"
date: "2025-08-25"
summary: "Shipping fixes and improvements to an online voting platform, after more than a year running the automations behind it, including the move from QuickBooks Online to NetSuite."
tags: ["Ruby on Rails", "Python", "NetSuite", "Zapier", "Stripe", "QuickBooks Online", "Pipedrive", "ClickUp"]
featured: true
order: 4
links: [{"label": "ElectionBuddy", "href": "https://electionbuddy.com"}]
---

## Overview

I joined ElectionBuddy, an online voting platform, in August 2025. I now work on the product itself, a Ruby on Rails app.

I started on the automation side, building and maintaining the workflows that connect the company's payment, accounting, sales, project management, forms and support tools. That meant designing new workflows when a team asked for one, keeping more than a hundred existing Zaps healthy, and tracing problems across several systems to find the root cause.

## Product development

- **Voter notices:** fixes and improvements to how administrators write, check and send email, SMS and WhatsApp notices.
- **Vote setup:** clearer warnings and small usability fixes for the people building a ballot, often starting from a customer support conversation.
- **Site upkeep:** removed a retired analytics tag from the whole app.
- **Internal tools:** dashboards and AI agents that check service projects for missing details, overdue steps and unpaid invoices.

## Automation highlights

- **Accounting migration.** Rebuilt the company's finance automations (invoices, payments, credit memos and refunds) when we moved from QuickBooks Online to NetSuite, including running both systems in parallel during the transition.
- **Historical data cleanup.** Wrote a script to backfill missing fields across years of historical sales records before the migration.
- **Report generation from the API.** Built automations that pull election data from the ElectionBuddy API into formatted Google Docs, replacing reports the team used to assemble by hand.
- **Contributions to the main codebase.** Shipped bug fixes and a payments improvement to the Ruby application, with tests.
- **Mentoring.** Trained a new automation intern, from practice Zaps to owning live workflows.

## Finance and billing

- **Credit and refund requests:** Paperform request forms with Slack approvals that create the accounting records automatically, plus reminders so sales reps can follow up before customer credits expire.
- **Payments to accounting:** maintained the automations that turn online payments into customer records, invoices and receipts, and hardened them against edge cases.
- **Reporting:** rebuilt the finance team's reports in NetSuite as shared saved searches and showed the team how to adjust them themselves.

## Election services operations

- **Project approval workflow:** a chain across the proposal, CRM, project management, chat and support tools. A signed proposal sets up the project automatically, with the right tasks, tags and links.
- **Project lifecycle:** automated debrief creation, time-budget tracking, onsite-event tasks and reminders.
- **Documents and folders:** automations that create and organize project folders in Google Drive.

## Sales and support

- **Meeting notes to the CRM:** AI meeting summaries post to the matching contact in Pipedrive.
- **AI lead intake:** an AI voice agent and a Gemini-powered event lead form that create and classify leads in the CRM.
- **Support routing:** designed AI-based routing that sends incoming messages to the right team inbox.
- **Renewals and onboarding:** renewal-deal automation, consultation-request intake and onboarding notifications.

## Reliability and efficiency

- **Leaner Zaps:** replaced chains of action steps with single Python code steps, cutting automation usage and making flows easier to maintain.
- **Resilience:** recovered and replayed missed runs after third-party outages, and rebuilt integrations when vendors changed their APIs.
- **Documentation:** documented how the automations work, both to support the accounting migration and so teammates can tell an automation bug from a change request.

## Skills used

| Area | Tools |
|---|---|
| Automation | Zapier (including Python code steps), Paperform, ClickUp automations |
| Finance | Stripe, QuickBooks Online, NetSuite |
| Sales and support | Pipedrive, Proposify, Re:amaze |
| Engineering | Ruby on Rails, Docker, REST APIs |
| AI | Gemini, AI voice agents, ClickUp AI agents |
