# Assistência de Contas

Contas a pagar, dívidas, compras parceladas, parcelas futuras e histórico financeiro.
PWA único (iPhone, Android e computador). Português do Brasil, moeda R$.

**Estado: Etapa 2 (projeto base e navegação).** Ainda não há funcionalidades financeiras nem banco criado.

## Tecnologias
React 18 + TypeScript + Vite · Tailwind CSS 3 + shadcn/ui (Radix) · React Router · TanStack Query (cache de leitura em IndexedDB) · Zustand · Framer Motion · React Hook Form + Zod · Supabase · vite-plugin-pwa · Vitest.
(Recharts entra na etapa do painel/gráficos.)

## Rodar
```bash
npm install
cp .env.example .env.local   # preencha depois de criar o projeto Supabase
npm run dev                  # http://localhost:5173
npm run typecheck && npm test && npm run build
```

## Criar o projeto Supabase (novo e independente)
1. Entre em https://supabase.com/dashboard e clique em **New project**.
2. Nome: `assistencia-de-contas`. Região: **South America (São Paulo)**.
3. Senha do banco: gere uma forte e guarde no gerenciador de senhas (nunca no código).
4. Se aparecer "Enable automatic RLS", deixe ligado. Aguarde o projeto ficar pronto.
5. Em **Project Settings → API**, copie a **Project URL** e a chave **anon/publishable**.
6. Coloque em `.env.local` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) ou nas variáveis da hospedagem.
7. **Nunca** use a chave `service_role` / `secret`: o app recusa essa chave ao iniciar.
8. Authentication → Users → **Add user** (e-mail e senha). Para uso pessoal, desative novos cadastros.
9. Não crie tabelas ainda: as migrações com RLS vêm na Etapa 3.

## Publicar sem computador (Cloudflare Pages)
Conecte o repositório do GitHub. Build: `npm run build`. Saída: `dist`. Variáveis: `NODE_VERSION=22`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

## Segurança
- Só a chave pública no front-end; a proteção dos dados será por RLS no banco.
- O service worker não guarda respostas da API; o cache de leitura é apagado ao sair da conta.
- Dinheiro sempre em centavos inteiros (`src/lib/format.ts`).
- Mutations não ficam na fila offline (falham se estiver sem internet).

## Navegação (técnicas 1 a 10)
Veja `src/features/navegacao/` e a lista de como testar em Configurações dentro do app.
