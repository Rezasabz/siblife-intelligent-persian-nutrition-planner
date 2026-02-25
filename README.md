# Sib Life Planner

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Rezasabz/siblife-intelligent-persian-nutrition-planner)

A production-ready AI-powered life planning application built on Cloudflare Workers. Features multi-session chat with intelligent agents, tool integration (web search, weather, MCP tools), streaming responses, and a modern React frontend with Shadcn UI.

## ✨ Key Features

- **Multi-Session Chat**: Persistent conversations with session management, titles, and activity tracking via Durable Objects.
- **AI Agent Integration**: Powered by Cloudflare AI Gateway with Gemini models, supporting model switching and streaming.
- **Tool Calling**: Built-in tools for web search (SerpAPI), weather, URL fetching, and extensible MCP (Model Context Protocol) server integration.
- **Modern UI**: Responsive React app with Tailwind CSS, Shadcn components, dark mode, sidebar layout, and smooth animations.
- **Production-Ready**: TypeScript, error boundaries, TanStack Query, React Router, and comprehensive session APIs.
- **Edge Deployment**: Zero-cold-start Durable Objects for agents, global session state, and Cloudflare observability.

## 🛠️ Tech Stack

- **Backend**: Cloudflare Workers, Hono, Agents SDK, Durable Objects, OpenAI SDK
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Shadcn UI, Lucide Icons
- **State & Data**: TanStack Query, Zustand, Immer, React Hook Form, Zod
- **Tools & Utils**: MCP SDK, SerpAPI integration, Framer Motion, Sonner toasts
- **Dev Tools**: Bun, ESLint, Wrangler, Cloudflare Vite plugin

## 🚀 Quick Start

1. **Clone and Install**:
   ```bash
   git clone <your-repo-url>
   cd sib-life-planner-ofqxw4jtsq4l9hgdv9gba
   bun install
   ```

2. **Configure Environment**:
   Edit `wrangler.jsonc` and add your secrets:
   ```bash
   wrangler secret put CF_AI_API_KEY
   wrangler secret put SERPAPI_KEY          # Optional: for web search
   wrangler secret put OPENROUTER_API_KEY   # Optional: alternative models
   ```

3. **Run Locally**:
   ```bash
   bun dev
   ```
   Open `http://localhost:3000` (or `$PORT`).

4. **Type Generation** (for IntelliSense):
   ```bash
   bun cf-typegen
   ```

## 💻 Development

- **Frontend**: Edit `src/` – Vite handles HMR.
- **Backend**: Extend routes in `worker/userRoutes.ts`. Agent logic in `worker/agent.ts` and `worker/chat.ts`.
- **Tools**: Add custom tools in `worker/tools.ts`. MCP servers in `worker/mcp-client.ts`.
- **Sessions**: Managed via `worker/app-controller.ts` Durable Object.
- **UI Components**: Shadcn-ready (`@components/ui/*`). Add via `bunx shadcn-ui@latest add <component>`.
- **Lint & Build**:
  ```bash
  bun lint
  bun build
  ```

Hot-reload works for both frontend and worker. Use `bun dev` for full-stack development.

## ☁️ Deployment

Deploy to Cloudflare Workers in one command:

```bash
bun deploy
```

Or manually:
```bash
bun build  # Build assets
wrangler deploy
```

**Production Checklist**:
- Set `CF_AI_BASE_URL` and `CF_AI_API_KEY` in Wrangler vars/secrets (required).
- Bind Durable Objects in `wrangler.jsonc`.
- Assets auto-bundle to KV via `assets` config (SPA fallback).
- Custom domain: `wrangler deploy --name production`.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Rezasabz/siblife-intelligent-persian-nutrition-planner)

## 🔧 Customization

- **Replace HomePage**: Edit `src/pages/HomePage.tsx` for your app UI.
- **New Routes**: Add to `worker/userRoutes.ts` (auto-loaded).
- **Models**: Update `src/lib/chat.ts` MODELS array.
- **Sidebar**: Customize `src/components/app-sidebar.tsx`.
- **Layout**: Use `AppLayout` from `src/components/layout/AppLayout.tsx`.

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/sessions` | Create new session |
| `GET` | `/api/sessions` | List sessions |
| `DELETE` | `/api/sessions/:id` | Delete session |
| `POST` | `/api/chat/:sessionId/chat` | Send message (stream supported) |
| `GET` | `/api/chat/:sessionId/messages` | Get chat state |
| `DELETE` | `/api/chat/:sessionId/clear` | Clear messages |

## 🤝 Contributing

1. Fork and clone.
2. `bun install`.
3. Make changes, `bun lint`.
4. Test locally: `bun dev`.
5. PR to `main`.

## ⚠️ License

MIT License. See [LICENSE](LICENSE) for details.

## 🙌 Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Agents SDK](https://developers.cloudflare.com/agents/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)

Built with ❤️ for Cloudflare's edge. Questions? Open an issue!