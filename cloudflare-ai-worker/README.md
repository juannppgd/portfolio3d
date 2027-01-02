# Conector Gratuito Gemini + Google Calendar / Meet para `juanpablogd.com` (\$0/mes)

El sitio **ya funciona 100% gratis** en GitHub Pages gracias al motor de IA semántico local incluido en `src/lib/portfolioKnowledge.ts`.

Con este Worker en Cloudflare (**\$0/mes**), el chat además:
- Responde con **Google Gemini 3.5 Flash Lite** (respaldos: `gemini-3.1-flash-lite` y `gemini-flash-lite-latest`).
- Detecta país para idioma inicial (`/geo`).
- Consulta disponibilidad real en **Google Calendar**, propone 2 a 3 horarios selectivos cercanos a la preferencia del cliente (con anticipación mínima de 2 horas) y agenda reuniones reales generando **Google Meet** + invitación oficial por correo a ambos calendarios.

## 1. Desplegar el Worker base

```bash
cd cloudflare-ai-worker
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Copia la URL que devuelve Cloudflare (ej. `https://juanpablogd-ai-chat.tuusuario.workers.dev`) y agrégala en GitHub:
- **Settings -> Secrets and variables -> Actions -> Variables**
- Nombre: `VITE_AI_CHAT_ENDPOINT`

## 2. Conectar Google Calendar + Google Meet (`juanpabgd2@gmail.com` con Gemini AI Pro)

Las reuniones y salas de Google Meet se crean desde **`juanpabgd2@gmail.com`** (para aprovechar reuniones sin límite de tiempo y herramientas de IA de Google AI Pro), mientras **`contact.juannppgd@gmail.com`** se mantiene como correo oficial de contacto en la web y recibe copia oculta de cada invitación (`guestsCanSeeOtherGuests: false`).

1. Inicia sesión en https://script.google.com con **`juanpabgd2@gmail.com`**.
2. Crea un proyecto nuevo y pega el contenido completo de `google-calendar-bridge.gs` en `Code.gs`.
3. En la barra izquierda, haz clic en **Servicios (+)** y agrega **Google Calendar API** (`Calendar`).
4. Ve a **Configuración del proyecto -> Propiedades de la secuencia de comandos** y agrega:
   - Propiedad: `BOOKING_SECRET`
   - Valor: una clave aleatoria segura (guárdala para el paso 6).
5. Pulsa **Implementar -> Nueva implementación -> Aplicación web**:
   - **Ejecutar como:** Yo (`juanpabgd2@gmail.com`)
   - **Quién tiene acceso:** Cualquier usuario
   - Autoriza los permisos y copia la URL `https://script.google.com/macros/s/.../exec`.
6. Guarda ambos secretos en Cloudflare (nunca en GitHub ni en el frontend):
   ```bash
   cd cloudflare-ai-worker
   npx wrangler secret put CALENDAR_SCRIPT_URL
   npx wrangler secret put CALENDAR_WEBHOOK_SECRET
   npx wrangler deploy
   ```
   Si aún no están configurados, el chat sigue funcionando normalmente en modo informativo sin errores.
