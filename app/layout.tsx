import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MiAutoMX - Marketplace de Autos",
  description: "Compra y vende autos de forma segura y confiable en México",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        {/* HubSpot Tracking Code */}
        <script
          type="text/javascript"
          id="hs-script-loader"
          async
          defer
          src="//js.hs-scripts.com/{process.env.HUBSPOT_PORTAL_ID}.js"
        ></script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
