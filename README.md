# SalvaBocado
**Rescata comida. Disfruta más.**

Plataforma para conectar restaurantes con personas que quieren rescatar alimentos aptos para consumo a precios especiales. Primera etapa: Ibagué, Colombia.

## Estructura inicial
- `apps/web`: portal web Next.js (cliente y paneles, por etapas).
- `apps/mobile`: aplicación Flutter (se incorpora en la siguiente fase).
- `supabase/migrations`: esquema y políticas de base de datos.
- `docs`: decisiones y documentación del proyecto.

## Stack previsto
Next.js + TypeScript + Tailwind CSS, Supabase (Postgres/Auth/Storage/Realtime) y Flutter para Android/iOS.

## Desarrollo local
Requiere Node.js 20 o superior.
```bash
cd apps/web
npm install
npm run dev
```

Crea `.env.local` a partir de `.env.example`. Nunca subas claves privadas al repositorio.

## Estado
Base inicial de interfaz y modelo de datos. Pagos, domicilios, autenticación real y publicación de ofertas se integrarán después de configurar Supabase y seleccionar proveedor de pagos.
