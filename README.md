# AgentBoard MVP

AgentBoard es un SaaS para pymes que necesitan analizar competidores sociales, detectar tendencias y operar campañas con aprobación humana obligatoria antes de publicar.

## Estado actual

Implementado en esta entrega:
- **Fase 0**: descubrimiento técnico, arquitectura modular definida, esquema Prisma inicial completo.
- **Fase 1**: bootstrap de Next.js + TypeScript + Tailwind + Prisma + auth base + layout + navegación + dashboard inicial.

## Arquitectura propuesta (MVP escalable)

```txt
src/
  app/                 # UI routes (App Router)
  components/          # Componentes compartidos de UI
  features/            # Módulos por feature
  lib/
    auth/              # Configuración auth (NextAuth)
    db/                # Cliente Prisma
    env/               # Validación de variables con zod
    logging/           # Logger base
server/
  services/            # Casos de uso y lógica de dominio
  repositories/        # Acceso a datos
  jobs/                # Definición de jobs BullMQ
  workers/             # Workers (Playwright/IA)
prisma/
  schema.prisma        # Modelo de dominio inicial
  seed.ts              # Seed base
prompts/               # Prompts versionados para agentes
scripts/               # utilidades de desarrollo
```

## Plan de implementación por fases

1. **Fase 0 — Descubrimiento técnico y plan** ✅
2. **Fase 1 — Bootstrap del proyecto** ✅
3. **Fase 2 — Dominio y CRUD base**
4. **Fase 3 — Jobs y workers (BullMQ + Redis)**
5. **Fase 4 — Recolección Playwright**
6. **Fase 5 — Normalización y análisis**
7. **Fase 6 — Agente de marketing (AI service desacoplado)**
8. **Fase 7 — UX completa MVP**
9. **Fase 8 — Cierre técnico (docs, deuda técnica, hardening)**

## Modelo de dominio inicial

Incluye entidades equivalentes a:
- User, Workspace, WorkspaceMember
- CompetitorAccount
- SocialPostRaw, SocialPostNormalized
- TrendSignal
- Campaign, CampaignIdea, ContentDraft
- Board, BoardColumn, BoardCard
- Approval
- AgentRun, JobExecution
- PublishJob
- ConnectedSocialAccount
- ScreenshotAsset

Ver: `prisma/schema.prisma`.

## Requisitos

- Node.js 22+
- PostgreSQL 15+
- Redis 7+ (preparado para siguientes fases)

## Variables de entorno

Copiar `.env.example` a `.env`.

## Scripts

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`
- `npm run typecheck`
- `npm run prisma:generate`
- `npm run prisma:migrate`
- `npm run prisma:seed`

## Run local

```bash
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run dev
```

## Notas de implementación

- Autenticación base con NextAuth + Credentials (lista para conectar formularios y sesiones en siguientes fases).
- Navegación y páginas mínimas del producto ya creadas.
- Se evita mock complejo; sólo placeholders UI mínimos donde aún no existe backend funcional de la fase correspondiente.
