export const metadata = {
  title: "Furniture Studio",
  description: "Interactive furniture shopping with trends and room ideas"
}

import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import StoreProvider from "@/components/StoreProvider"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-brand-50 text-brand-900 antialiased">
        <StoreProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  )
}
