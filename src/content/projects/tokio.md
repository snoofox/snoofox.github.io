---
title: tokio
summary: Personal AI stylist, catalog search, price-drop tracker, and virtual try-on built around PostgreSQL (pgvector) and FashionCLIP embeddings.
category: Systems & AI
tools: [Go, TypeScript, Python, pgvector, FashionCLIP, Expo]
featured: true
order: 1
year: "2026"
image: /projects/tokio.png
repo: https://github.com/snoofox/tokio
---

Online fashion catalogs are messy—store titles, tags, and category labels frequently contradict the actual garment in the photo. `tokio` fixes that by grounding search, feeds, and styling recommendations in visual embeddings and vision captions instead of trusting merchant text.

## Architecture

- **Core API (`Go` / `Gin`)**: Handles auth/OAuth, personalized feeds, `pgvector` similarity search, digital wardrobe, credit ledger, virtual try-on (`Fal AI`), and `LISTEN`/`NOTIFY` workers for price-drop push notifications via Firebase FCM.
- **Embedding & Classification (`Python` / `FastAPI` / `ONNX` / `ZeroMQ`)**: Runs `Marqo/marqo-fashionCLIP` on ONNX Runtime over a ZeroMQ `ROUTER` socket to generate 512-d image and text vectors, plus scikit-learn classifiers that gate products into `Published`, `NeedsReview`, or `Rejected`.
- **AI Stylist (`TypeScript` / `Hono` / `Mastra`)**: Streams styling advice over SSE using Postgres-backed memory and tools for catalog search, wardrobe lookup, price alerts, and virtual try-on.
- **Clients & Crawler**: Expo React Native mobile/web app, Vite admin dashboard for reviewing flagged items, Astro site, and a scheduled Shopify + sitemap scraper.
