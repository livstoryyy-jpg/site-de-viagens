
# DreamStay (Next.js)

Site interativo estilo Booking, com busca, filtros e listagem de hotéis.
Funciona **sem backend externo** por padrão (usa dados mock), e pode usar **Supabase** opcionalmente.

## Rodar localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000

## Deploy na Vercel
- Conecte este repositório no Vercel → `Deploy`

## Ativar Supabase (opcional)
1. Crie um projeto em supabase.com
2. Crie uma tabela `hotels` com colunas: id(int8), name(text), city(text), country(text), rating(float8), reviews(int8), pricePerNight(int8), image(text), tags(text[])
3. Copie `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` para `.env`
4. Defina `USE_SUPABASE=true` nas variáveis de ambiente (Vercel → Project → Settings → Environment Variables)
