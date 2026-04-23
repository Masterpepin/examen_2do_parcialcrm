# MiAutoMX Landing Page

Landing page para el marketplace de autos MiAutoMX con integración completa con HubSpot.

## Características

- ✅ Next.js 14 con App Router
- ✅ Tailwind CSS para diseño moderno y responsivo
- ✅ Formulario de captura de leads con validación
- ✅ Validación de números de WhatsApp de México (+52)
- ✅ Integración con HubSpot Forms API
- ✅ Tracking code de HubSpot para analytics
- ✅ Diseño moderno con colores de confianza (azul, gris oscuro, blanco)
- ✅ Totalmente responsivo

## Configuración

### 1. Variables de Entorno

Copia el archivo de ejemplo y configura tus credenciales de HubSpot:

```bash
cp .env.local.example .env.local
```

Edita `.env.local` con tus credenciales:

```env
HUBSPOT_PORTAL_ID=tu_portal_id_aqui
HUBSPOT_FORM_GUID=tu_form_guid_aqui
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 2. Obtener credenciales de HubSpot

1. Ve a tu cuenta de HubSpot
2. Navega a **Marketing > Formularios**
3. Crea un formulario nuevo o selecciona uno existente
4. Agrega los siguientes campos al formulario:
   - Nombre (firstname)
   - Apellido (lastname)
   - Teléfono (phone)
   - Tipo de interés (tipo_de_interes) - Dropdown: Comprador/Vendedor
   - Presupuesto estimado (presupuesto_estimado) - Dropdown con rangos
5. En la pestaña **Compartir**, busca el `portalId` y `formGuid`
6. Copia estos valores en tu archivo `.env.local`

### 3. Instalación de dependencias

```bash
npm install
```

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del Proyecto

```
miautomx-landing/
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.ts       # API route para HubSpot
│   ├── globals.css            # Estilos globales
│   ├── layout.tsx             # Layout principal con tracking code
│   └── page.tsx               # Landing page con formulario
├── public/                    # Assets estáticos
├── .env.local.example         # Template de variables de entorno
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Despliegue

### Vercel (Recomendado)

1. Sube tu código a GitHub
2. Conecta tu repositorio a [Vercel](https://vercel.com)
3. Configura las variables de entorno en el dashboard de Vercel
4. Despliega automáticamente

### AWS Amplify

1. Sube tu código a GitHub
2. Conecta tu repositorio a [AWS Amplify](https://aws.amazon.com/amplify/)
3. Configura las variables de entorno
4. Despliega

### Build manual

```bash
npm run build
npm start
```

## Integración con HubSpot

### API Route (/api/leads)

La API route recibe los datos del formulario y los envía a HubSpot:

- **Endpoint**: `POST /api/leads`
- **Body**:
  ```json
  {
    "nombre": "Juan Pérez",
    "whatsapp": "+525512345678",
    "interes": "comprar",
    "presupuesto": "200k_300k"
  }
  ```

### Mapeo de Campos

| Campo Formulario | Campo HubSpot | Valor |
|-----------------|---------------|-------|
| nombre | firstname, lastname | Separado en nombre y apellido |
| whatsapp | phone | Formato +52XXXXXXXXXX |
| interes | tipo_de_interes | "Comprador" o "Vendedor" |
| presupuesto | presupuesto_estimado | Rango de precios en texto |

### Tracking Code

El tracking code de HubSpot se incluye automáticamente en el layout para:
- Capturar comportamiento del usuario
- Seguimiento de conversiones
- Analytics y reportes

## Validación de WhatsApp

El formulario valida automáticamente los números de WhatsApp de México:

- Acepta 10 dígitos (ej: 5512345678)
- Acepta 12 dígitos con 52 (ej: 525512345678)
- Acepta 13 dígitos con 521 (ej: 5215512345678)
- Convierte automáticamente a formato internacional (+52...)

## Automatización de WhatsApp (Fase 2)

Para automatizar el envío de mensajes por WhatsApp cuando se recibe un lead:

1. Ve a **Automatizaciones > Workflows** en HubSpot
2. Crea un nuevo workflow
3. Trigger: "Cuando se llene el formulario MiAutoMX"
4. Condición: Si `tipo_de_interes` == "Vendedor"
5. Acción: Enviar Webhook a Zapier/Make.com
6. En Zapier/Make.com: Conecta el webhook a la API de WhatsApp

## Soporte

Para problemas o preguntas, contacta al equipo de desarrollo.

## Licencia

© 2024 MiAutoMX. Todos los derechos reservados.
