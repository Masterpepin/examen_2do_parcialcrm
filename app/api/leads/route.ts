import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre, whatsapp, interes, presupuesto } = body

    // Validate required fields
    if (!nombre || !whatsapp || !interes || !presupuesto) {
      return NextResponse.json(
        { error: "Todos los campos son requeridos" },
        { status: 400 }
      )
    }

    // Get HubSpot credentials from environment variables
    const portalId = process.env.HUBSPOT_PORTAL_ID
    const formGuid = process.env.HUBSPOT_FORM_GUID

    if (!portalId || !formGuid) {
      console.error("HubSpot credentials not configured")
      return NextResponse.json(
        { error: "Error de configuración del servidor" },
        { status: 500 }
      )
    }

    // Map interest type to HubSpot field
    const interesLabel = interes === "comprar" ? "Comprador" : "Vendedor"

    // Map budget to readable format
    const presupuestoLabels: Record<string, string> = {
      "menos_100k": "Menos de $100,000 MXN",
      "100k_200k": "$100,000 - $200,000 MXN",
      "200k_300k": "$200,000 - $300,000 MXN",
      "300k_500k": "$300,000 - $500,000 MXN",
      "500k_800k": "$500,000 - $800,000 MXN",
      "mas_800k": "Más de $800,000 MXN",
    }

    // Prepare HubSpot form submission
    const hubspotData = {
      submittedAt: Date.now(),
      fields: [
        {
          name: "firstname",
          value: nombre.split(" ")[0],
        },
        {
          name: "lastname",
          value: nombre.split(" ").slice(1).join(" ") || "",
        },
        {
          name: "phone",
          value: whatsapp,
        },
        {
          name: "tipo_de_interes",
          value: interesLabel,
        },
        {
          name: "presupuesto_estimado",
          value: presupuestoLabels[presupuesto] || presupuesto,
        },
      ],
      context: {
        pageUri: process.env.NEXT_PUBLIC_SITE_URL || "https://miautomx.com",
        pageName: "MiAutoMX Landing Page",
      },
    }

    // Submit to HubSpot Forms API
    const hubspotResponse = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(hubspotData),
      }
    )

    if (!hubspotResponse.ok) {
      const errorText = await hubspotResponse.text()
      console.error("HubSpot API error:", errorText)
      return NextResponse.json(
        { error: "Error al enviar el formulario a HubSpot" },
        { status: 500 }
      )
    }

    const hubspotResult = await hubspotResponse.json()

    return NextResponse.json(
      { 
        success: true, 
        message: "Formulario enviado exitosamente",
        hubspotId: hubspotResult?.id 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error processing lead submission:", error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}
