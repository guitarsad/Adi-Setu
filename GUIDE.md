# Adi Setu — Quick Guide

**National Tribal Artisan Registry** · demonstration prototype by SYMB for the Ministry of Tribal Affairs.
Live demo: **https://gitadisetu.vercel.app**

> A voice-first concept for giving every tribal artisan in India one verified identity, built on Government infrastructure (Bhashini, WhatsApp/IVR, Aadhaar, TRIFED). All data is simulated — no real personal data is processed.

---

## Global features (every page)

- **Header & nav** — Adi Setu brand, illustrative crest, and links to Home, Onboard, Dashboard, Registry, About.
- **Accessibility toolbar** — font size A−/A/A+, high-contrast toggle, **EN / हिन्दी** language switch, and a skip-to-content link. Settings persist across pages.
- **Footer** — quick links, illustrative contact, accessibility statements, and the "demonstration prototype" disclaimer.

## Home (`/`)
Landing page telling the story: hero with the core promise, **the stakes**, **the problem today** (fragmented data, excluded users), a 5-step **how it works**, the **Government infrastructure** it builds on, the **impact** chain, and a call-to-action to try the demo.

## Onboard an Artisan (`/onboard`)
A simulated, voice-first onboarding wizard with a live step tracker:
1. **Channel** — WhatsApp, toll-free IVR, or assisted field worker.
2. **Language** — pick from 22 Bhashini languages.
3. **Voice conversation** — a chat-style simulation where spoken answers auto-fill the artisan's name, craft, village, state, and tribe (with text-to-speech playback).
4. **Photo & identity** — capture artisan/product photos and run a simulated Aadhaar verification.
5. **Consent** — play a DPDP-aligned consent notice and record voice consent.
6. **Deduplication** — check the record against existing schemes (TRIFED, PM Vishwakarma, Van Dhan, Handicrafts) and merge if matched.
7. **Done** — a new (or merged) profile is created and added to the registry; jump straight to it.

## Dashboard (`/dashboard`)
Ministry analytics that update live as you onboard artisans in the session:
- **KPI cards** — total artisans, % Aadhaar-verified, % consent recorded, languages live.
- **Charts** — artisans by state, onboarding channel (donut), top crafts, onboardings per month, top languages, and data-quality stats.
- **Recent onboardings** table linking to each artisan profile.

## Registry (`/registry`)
Searchable directory of all artisans:
- **Search** by name, ID, or village; **filter** by state, craft, channel, source, and verified status.
- Banded results table with verified/consent badges and dedup status; **pagination** through records.
- Click any artisan ID to open their profile.

## Artisan Profile (`/registry/<id>`)
Full record for one artisan — craft & tribe, location, masked contact/UPI, onboarding details, source & dedup lineage, and language support. Includes an **Export record (demo)** button that downloads the profile as JSON.

## About (`/about`)
How it works at a system level: the guiding principle (*Integrate, don't rebuild*), an **architecture diagram** (artisan → WhatsApp/IVR → Bhashini → field app → master registry → ministry dashboard), illustrative craft traditions (Warli, Gond, Pattachitra, Dokra), the three rollout phases, and the SYMB / disclaimer note.

---

*Design: warm, earthy "Tribes India / TRIFED" theme — forest green, terracotta, ochre and sand, with a Warli/Gond tribal-art motif. WCAG-aware contrast and a full accessibility toolbar throughout.*
