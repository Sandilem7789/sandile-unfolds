# 🧠 sandile-unfolds

**Sandile Mathenjwa — Full Stack Developer Portfolio with Embedded AI Agent and Workflow Automation**

This portfolio showcases Sandile’s web development work and integrates an AI agent built with ElevenLabs.  
Visitors can **type or talk** to the agent to ask about projects, skills, and background.
Future updates may add SaaS networking features.

---

## 🚀 Why this project

To create a clean, professional portfolio that blends technical depth with automation and interactivity — empowering recruiters and visitors to discover relevant information effortlessly.

---

## ✨ Features (Current)

- **Portfolio Showcase**  
  Modular React components highlight projects, skills, and background.

- **AI Agent (text and voice)**
  An ElevenLabs agent answers questions about Sandile’s work. Its widget only loads when a visitor opens it.

- **Visitor Analytics via n8n**  
  Events are routed to n8n workflows for dashboards, notifications, and engagement tracking.

---

## 🛠️ Tech Stack

| Layer        | Tools & Frameworks                          |
|--------------|---------------------------------------------|
| Frontend     | React, TypeScript, Vite                     |
| Styling      | Tailwind CSS, ShadCN UI                     |
| Hosting      | Netlify (static site)                       |
| Automation   | n8n workflows                               |
| Backend      | VPS‑hosted APIs, secure webhook endpoints   |

---

## 📦 Installation

```bash
git clone https://github.com/Sandilem7789/sandile-unfolds.git
cd sandile-unfolds
npm install
npm run dev

---

## 🎧 AI Agent

- **Where it lives**: `src/hooks/use-portfolio-agent.ts` loads the ElevenLabs widget and opens it. The landing page link and the `/agent` page both use it.
- **Agent ID**: set `VITE_ELEVENLABS_AGENT_ID` in `.env`. The prompt, voice and knowledge base are managed in ElevenLabs.
