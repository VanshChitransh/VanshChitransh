## Hi, I'm Vansh

I study Computer Science at Scaler School of Technology and Data Science at IIT Madras (both 2024 to 2028).
I build full stack products and put them live. Most of what is below has a working link you can open.

**Building something that deserves a cool engineer? Hit me up.**

📫 vanshchitransh32@gmail.com · 🌐 [vanshverse.vercel.app](https://vanshverse.vercel.app) · [LinkedIn](https://www.linkedin.com/in/vansh-chitransh) · [X](https://x.com/vanshverse)

### Work

**Wabby.ai** · Founding Software Engineering Intern · Jan to Apr 2026
* Built the core of a WhatsApp Business app with AI agents (Next.js, Apollo GraphQL): login, onboarding, the chat inbox, dashboard and the Ask Wabby AI assistant.
* Built real time messaging: messages show instantly and move through WhatsApp style ticks (sent, delivered, read) over GraphQL subscriptions. Fixed duplicate messages when the server ID replaces the temporary one.
* Added cursor based pagination with infinite scroll for conversations and messages, behind a mapper layer so the UI needed no changes when the live backend replaced mock data.
* Built a daily AI summary pipeline on the NestJS backend: a nightly cron, background workers that write the summary, a TypeORM migration, and a GraphQL subscription that pushes it to the app without a refresh.
* Fixed the AI assistant's context: the business's own replies were never saved to the memory layer, so the AI only saw what customers said. Made context memory first, with recent messages as a fallback.

**Evolving Bytes** · Founding Developer Intern · Sep to Dec 2025
* Built [ConsultaBid](https://consultabid.com) from scratch to production. It turns a home inspection PDF into an itemised repair estimate using a two stage Gemini pipeline.

**SuperDev Fellowship** · Fellow · Mar to Jun 2026
* Studied Solana internals: accounts, PDAs, CPI, and how a transaction moves through the validator.

### Projects

| Project | What it does | Built with |
|---|---|---|
| [**Prometheus**](https://github.com/VanshChitransh/Prometheus) · [live](https://prometheus-arkiv.vercel.app) | Watches data stored on Arkiv and warns you before it expires. Telegram bot, web app and an npm SDK. Two workers fail over without locks or a shared database. | TypeScript, Node.js, React, SQLite |
| [**Tarani**](https://github.com/VanshChitransh/Tarani) · [live](https://tarani.io) | Checks if a Solana Token-2022 mint will work on Jupiter, Raydium, Orca, Phantom and Solflare, by simulating real transfers on a forked validator. | TypeScript, Next.js, Solana |
| [**MARGIN**](https://github.com/VanshChitransh/playmargin) · [play](https://playmargin.fun) | Multiplayer agar.io where your size is a loan. Owe too much and you get eaten. Settles on a NEAR contract written in Rust. | Colyseus, PixiJS, Rust, NEAR |
| [**Money Desk**](https://github.com/VanshChitransh/money-desk) · [live](https://money-desk-ai.vercel.app) | A team of AI agents that runs WhatsApp sales and payments for live selling shops. Plain code checks every rupee. | TypeScript, Mozaik |
| [**Pramaan**](https://github.com/VanshChitransh/pramaan) · [live](https://usepramaan.vercel.app) | Checks a construction submittal against the spec and cites the quote and page for every answer. Also an MCP server. | TypeScript, LLMs |
| [**AeroIndx**](https://github.com/VanshChitransh/AeroIndx) · [live](https://aeroindx.vercel.app) | Air pollution and weather forecasting for Delhi NCR on a 3D globe. Built for Smart India Hackathon 2026. | TypeScript |
| [**StockPilot**](https://github.com/VanshChitransh/stockpilot-devops-capstone) | An inventory app shipped through a full DevOps pipeline: Docker, GitHub Actions, Trivy, Terraform on AWS EKS, Helm. | FastAPI, React, Kubernetes |

### Open source

* [neomjs/neo](https://github.com/neomjs/neo/pulls?q=is%3Apr+author%3AVanshChitransh+is%3Amerged): fixed timeline items jumping rows on edge resize, fixed the tree toggle position in the grid, and made flaky tooltip tests reliable.
* [elmohq/elmo](https://github.com/elmohq/elmo/pull/1246): made headings, tabs and buttons consistent across the organization settings pages.
* Reported an SDK billing bug to [Arkiv](https://github.com/Arkiv-Network/reported-issues/issues/18)

### Tools I use

* **Languages:** TypeScript, JavaScript, Python, Rust, SQL
* **Web:** React, Next.js, Node.js, Express, FastAPI
* **Data:** PostgreSQL, MongoDB, Redis, SQLite
* **Web3:** Solana, Token-2022, NEAR
* **Infra:** Docker, Kubernetes, Terraform, GitHub Actions, Vercel
