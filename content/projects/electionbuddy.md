---
title: "Automation and integrations at ElectionBuddy"
category: "Work"
date: "2025-08-25"
summary: "Fifteen months running the automation layer behind billing, sales and election services, including moving every finance automation from QuickBooks Online to NetSuite."
tags: ["Zapier", "Python", "NetSuite", "QuickBooks Online", "Stripe", "Pipedrive", "ClickUp", "Ruby"]
featured: true
order: 3
links: [{"label": "ElectionBuddy", "href": "https://electionbuddy.com"}]
---

## Overview

I joined ElectionBuddy, an online voting platform, in August 2025. My job is the automation layer that connects the tools the company runs on: Stripe and the ElectionBuddy platform for payments, QuickBooks Online and later NetSuite for accounting, Pipedrive and Proposify for sales, ClickUp for election services, Paperform for internal forms, and Re:amaze for support.

In practice that means building new workflows when a team asks for one, keeping more than a hundred existing Zaps healthy, and tracking down why a record that "should exist" doesn't.

## Highlights

- **Moved finance automation onto a new accounting system.** I audited every Zap with an accounting step and rebuilt invoices, cash sales, payments, credit memos and refunds for NetSuite. QuickBooks and NetSuite ran in parallel until the November 2026 cutover.
- **Cleaned up about 75,000 historical sales receipts with a script.** I added product type and date data to old receipts ahead of the migration. Only 13 records needed manual follow-up.
- **Generated certification letters and risk-assessment reports** from ElectionBuddy API data into formatted Google Docs, so the services team no longer builds them by hand.
- **Shipped my first changes to the main codebase:** a billing-account change to the card-on-file charge flow, with tests, and fixes for an accounts API filter bug and a preferential-voting results bug.
- **Mentored our new automation intern**, from practice Zaps to owning live production workflows.

## Finance and billing

- **Credit memos and refunds:** built request forms in Paperform with Slack approvals that create the QuickBooks credit memo automatically, plus reminders so sales reps know when customer credits are about to expire.
- **Payments to accounting:** maintained the Zaps that turn Stripe charges, self-service purchases and one-time payments into customers, invoices and sales receipts. Tracked down edge cases such as customers paying before an accounting record existed, and duplicate billing IDs caused by a change in Stripe's metadata format.
- **Getting ready for a Stripe address upgrade:** reworked the Stripe-triggered Zaps so invoices use the address from the card payment.
- **Tax rules:** led the investigation into which products should carry GST and drafted new tax-code rules for NetSuite.
- **Reporting:** recreated the finance team's QuickBooks reports as shared NetSuite saved searches and taught the team to adjust them themselves.

## Election services operations

- **Project approval workflow:** a chain across Proposify, Pipedrive, ClickUp, Slack and Re:amaze. A signed proposal creates the services card, maps each purchased item to tags and activities, links the support inbox and flags vote-date changes.
- **Debriefs, time budgets and onsite events:** automated debrief creation, time-budget tracking, onsite scrutineering subtasks and travel-request reminders.
- **Documents and folders:** Zaps that create and watch Google Drive election folders, and a voter-requirements form and email for the services team.

## Sales and support

- **Meeting notes to the CRM:** Read AI summaries post to the matching Pipedrive person, but only when a matching activity exists.
- **AI lead intake:** an after-hours AI voice agent that creates Pipedrive deals, and a Gemini-powered trade-show form that classifies leads by industry and creates them in Pipedrive and Customer.io.
- **Support routing:** designed AI-based routing that sends voicemails to the right team inbox in Re:amaze.
- **Renewals and onboarding:** renewal-deal duplication, consultation-request intake, and onboarding notifications driven by Proposify.

## Reliability and cost

- **Cutting Zapier task usage:** replaced chains of Stripe action steps with single Python code steps and reconciled the Zap inventory to stay within the plan's task limit.
- **Recovering from outages:** after Zapier, AWS and third-party outages, I replayed missed runs and rebuilt the Proposify Zaps when the vendor changed its integration without notice.
- **Working around platform limits:** split long-running code steps that hit Zapier's 30-second limit on large elections, and proposed scoped, short-lived API tokens in place of a shared key.
- **Documentation:** wrote up the full QuickBooks-in-Zapier setup for the migration, the services automation processes, and a clear line between an automation bug and a change request.

## Tools

| Area | Tools |
|---|---|
| Automation | Zapier (including Python code steps), Paperform, ClickUp automations |
| Finance | Stripe, QuickBooks Online, NetSuite, Bill.com |
| Sales and support | Pipedrive, Proposify, Re:amaze, Aircall, Customer.io, Read AI |
| Engineering | Ruby, Docker, AWS CLI, the ElectionBuddy REST API |
| AI | Gemini, AI voice agents, ClickUp AI agents |

## Timeline

| When | Focus |
|---|---|
| Aug–Sep 2025 | Onboarding, first Zap fixes, the pay-per-election account flow |
| Oct–Dec 2025 | Credit memo and refund workflows, cutting Zapier task usage, renewal logic |
| Jan–Mar 2026 | Dev environment, certification and risk-assessment reports, first code changes |
| Apr–Jul 2026 | Services workflow overhaul, historical receipt cleanup, AI lead intake |
| Aug–Oct 2026 | NetSuite integration build, mentoring a new automation intern |
| Nov 2026 | NetSuite live, post-cutover cleanup, tax-code rules |
