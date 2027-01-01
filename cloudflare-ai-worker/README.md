# Conector Gratuito Gemini 3.5 Flash Lite para `juanpablogd.com` ($0/mes)

El sitio **ya funciona 100% gratis** en GitHub Pages gracias al motor de IA semántico local incluido en `src/lib/portfolioKnowledge.ts`.

Si además quieres que el chat responda con **Google Gemini 3.5 Flash Lite** (con respaldo `gemini-3.1-flash-lite` y `gemini-flash-lite-latest`) en la nube (manteniendo **costo $0/mes**, sin tarjeta y sin exponer jamás tu clave en GitHub), sigue estos 3 pasos:

1. **Crea tu clave gratuita en Google AI Studio** (tier gratuito, sin facturación):
   - Entra a https://aistudio.google.com/app/apikey
   - Pulsa **Create API key** y cópiala.

2. **Despliega este Worker gratuito en Cloudflare** (plan Free: 100.000 peticiones/día gratis):
   ```bash
   cd cloudflare-ai-worker
   npx wrangler login
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler deploy
   ```
   Copia la URL que te devuelva Cloudflare (ejemplo: `https://juanpablogd-ai-chat.tuusuario.workers.dev`).

3. **Conéctalo a tu portafolio en GitHub Actions**:
   - En GitHub → **Settings → Secrets and variables → Actions → Variables**, crea:
     - Nombre: `VITE_AI_CHAT_ENDPOINT`
     - Valor: `https://juanpablogd-ai-chat.tuusuario.workers.dev`
   - Vuelve a ejecutar el workflow de despliegue. Si en algún momento se alcanza el límite gratuito diario, la web cae automáticamente al motor semántico local sin mostrar errores.
