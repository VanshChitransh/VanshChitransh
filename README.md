## Hi, I'm Vansh

I study Computer Science at Scaler School of Technology and Data Science at IIT Madras (both 2024 to 2028).
I build full stack products and put them live.

**Building something that deserves a cool engineer? Hit me up.**

📫 vanshchitransh32@gmail.com · 🌐 [vanshverse.vercel.app](https://vanshverse.vercel.app) · [LinkedIn](https://www.linkedin.com/in/vansh-chitransh) · [X](https://x.com/vanshverse)

### Work

**Wabby.ai** · Founding Software Engineering Intern · Jan to Apr 2026
* Built the core of a WhatsApp Business app with AI agents (Next.js, Apollo GraphQL): login, onboarding, the chat inbox, dashboard and the Ask Wabby AI assistant.
* Built real time messaging: messages show instantly and move through WhatsApp style ticks (sent, delivered, read) over GraphQL subscriptions. Fixed duplicate messages when the server ID replaces the temporary one.
* Added cursor based pagination with infinite scroll for conversations and messages, behind a mapper layer so the UI needed no changes when the live backend replaced mock data.
* Built a daily AI summary pipeline on the NestJS backend: a nightly cron, background workers that write the summary, a TypeORM migration, and a GraphQL subscription that pushes it to the app without a refresh.
* Fixed the AI assistant's context: the business's own replies were never saved to the memory layer, so the AI only saw what customers said. Made context memory first, with recent messages as a fallback.

**Evolving Bytes** · Founding Developer Intern · Aug to Dec 2025
* Built [ConsultaBid](https://consultabid.com) from scratch to production (React, Node.js, Express, PostgreSQL, Python). It turns a 30+ page home inspection PDF into an itemised repair estimate in minutes: OCR reads the report, then an LLM turns every defect into structured data (category, severity, location).
* Built a rule-based Python pricing engine on a category × severity matrix, so the AI never sets a price. The same report always gets the same total, and every line item can be traced back to the rule behind it.

**SuperDev Fellowship** · Fellow · Mar to Jun 2026
* Studied Solana internals: accounts, PDAs, CPI, and how a transaction moves through the validator.
