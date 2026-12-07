---
title: snoo
summary: Terminal-based universal feed reader built in Go supporting Reddit, RSS/Atom, and Lobsters backed by local SQLite.
category: Systems & AI
tools: [Go, SQLite, TUI, RSS]
featured: true
order: 4
year: "2026"
image: /projects/snoo.png
repo: https://github.com/snoofox/snoo
---

A lightweight terminal feed reader written in Go for browsing Reddit, RSS/Atom feeds, and Lobsters without leaving the keyboard.

## Install & Usage

```sh
CGO_ENABLED=1 go install github.com/snoofox/snoo@latest

snoo sub add golang
snoo sub rss https://hnrss.org/frontpage
snoo sub lobsters active
```

- Stores subscriptions and read state locally in SQLite.
- Supports keyboard-driven navigation and fast multi-source feed syncing.
