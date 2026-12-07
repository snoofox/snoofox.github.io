---
title: Lolly
summary: Tactile vocabulary learning app with spaced repetition, quizzes, and custom artwork—built with Expo, Cloudflare Workers, and D1.
category: Apps, Web & Bots
tools: [React Native, Expo, Cloudflare Workers, Hono, D1]
featured: true
order: 2
year: "2026"
image: /projects/lolly.png
live: https://play.google.com/store/apps/details?id=com.ketone.lolly
---

A tactile vocabulary learning app shipped on Google Play, built with React Native (Expo), Shopify Restyle, and a Cloudflare Workers + D1 backend.

## Highlights

- **Spaced-Repetition Engine**: Tracks word mastery and review intervals in Cloudflare D1, keeping SRS state consistent across sessions.
- **Shared End-to-End Schemas**: Frontend and Hono API workers share TypeScript request/response schemas for strict client-server validation.
- **Lolly Studio**: Local authoring app for generating, reviewing, and publishing definitions, vocabulary quizzes, and artwork.
- **Auth & Offline-Friendly UX**: Firebase authentication, guest onboarding, and Restyle-based light/dark theming.
