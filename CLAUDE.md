# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (Express + Vite HMR) on port 5000
npm run build      # Build client (Vite) + bundle server (esbuild) into dist/
npm run start      # Run production build
npm run check      # TypeScript type-check (no emit)
npm run db:push    # Push Drizzle schema changes to the database
```

There is no test suite configured. `npm run check` is the closest equivalent for validating correctness.

## Environment Variables

- `OPENAI_API_KEY` — required for food image analysis; falls back to `"sk-dummy"` if unset
- `DATABASE_URL` — required only when running `db:push`; the app itself uses in-memory storage

## Architecture

This is a monorepo with a single Express server that serves both the API and the React SPA. In development, Vite runs as middleware inside Express (see `server/vite.ts`). In production, the built static files are served from `dist/public/`.

**Request flow:**
1. User uploads a food image → client converts it to a base64 string
2. `POST /api/analyze` receives `{ image: string }` (validated by `analyzeImageSchema` from `shared/schema.ts`)
3. `server/openai.ts` sends the base64 image to GPT-4o vision with a structured JSON prompt
4. The response (`{ primaryItem, toppings, garnishes }`) is returned directly to the client — nothing is persisted

**Key architectural note:** Although `shared/schema.ts` defines `foodAnalyses` and `users` Drizzle tables, and `server/storage.ts` has an in-memory `MemStorage` class, neither is wired into the analysis flow. The `/api/analyze` route calls OpenAI and returns results without storing them. The database schema and storage layer are stubs for future use.

### Path Aliases

Configured in both `tsconfig.json` and `vite.config.ts`:

- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets/*` → `attached_assets/*`

### Shared Types

`shared/schema.ts` is the single source of truth for Drizzle table definitions and Zod validation schemas. The `analyzeImageSchema` is imported by the server route for request validation.

`client/src/types/index.ts` defines the client-side `AnalysisResult` and `ErrorState` interfaces, which must match the shape returned by `server/openai.ts`'s `FoodAnalysisResult`.

### Frontend State Machine

The `home.tsx` page drives the UI through mutually exclusive render states based on component-local state:
- No file selected → `ImageUploader`
- File selected, not analyzing → `ImagePreview`
- Analyzing → `LoadingState`
- Results ready → `AnalysisResults`
- Error → `ErrorDisplay` (rendered alongside other states, not exclusively)

Mutations use TanStack Query (`useMutation`). The `queryClient` in `lib/queryClient.ts` disables automatic refetching and retries globally.

### UI Components

All UI primitives live in `client/src/components/ui/` and are Shadcn/Radix components. Theme customization goes through `theme.json` (picked up by the `@replit/vite-plugin-shadcn-theme-json` Vite plugin) and `tailwind.config.ts`. Colors use CSS variables following the Shadcn convention (`hsl(var(--primary))` etc.).

### OpenAI Integration

`server/openai.ts` uses `gpt-4o` with `response_format: { type: "json_object" }`. The model comment at the top of that file states not to change the model unless explicitly requested. The server JSON body limit is set to `50mb` to accommodate base64-encoded images.
