---
title: 'Tickets: Simple Task Management'
pubDate: 2026-11-27
description: 'Zero-bloat, repo-native markdown task tracking for autonomous agents and CLI workflows.'
author: 'Samuel Meyers'
image:
  url: '/tickets-banner.png'
  alt: 'Tickets Skill Announcement Banner'
tags: ["ai", "agents", "cli", "project", "open-source"]
---

# Tickets: Simple Task Management

AI agents are great at churning out code, but they are notoriously terrible at keeping track of state across long sessions without bloated SaaS tooling or heavy databases. 

To solve this, I built **Tickets: Simple Task Management**—an MIT-licensed, repo-native markdown workflow engine designed specifically for local CLI tools, Antigravity, and autonomous AI agents. 

No external database. No dashboard subscriptions. Just clean, deterministic Markdown files living right inside your project repository.

# How It Works

The entire workflow revolves around a strict file naming convention and verified lifecycle states:

- **Numbered Tracking:** Every ticket starts as `{nnnn}-{name_slug}.md` inside a local `tickets/` directory (e.g. `0001-setup-agent-server.md`).
- **Completion Verification:** When a task is completed and verified against its explicit acceptance criteria, the file is atomically renamed to `{nnnn}-{name_slug}.complete.md`.
- **Zero-Dependency Automation:** Ships with cross-platform scripts (`list_tickets.ps1`, `list_tickets.sh`, and `list_tickets.py`) to let agents and developers instantly scan backlogs, active tasks, and velocity without firing up an external API.

# Battle-Tested on Project Engine

We didn't just build this in theory—we put it directly through its paces managing the architecture and runtime tickets for **Project Engine** (our Go and LuaJIT 3D game engine). 

From orchestrating OpenGL renderers and ImGui consoles to tracking live Jolt Physics FFI integrations, the ticket workflow kept agent tasks scoped, documented, and fully auditable from start to finish.

# Skill Status

Passed review and live on the marketplace.

[Agensi Skill](https://www.agensi.io/skills/tickets-simple-task-management) | [GitHub Repository](https://github.com/SamSoupSauce/gemini-tickets-skill)
