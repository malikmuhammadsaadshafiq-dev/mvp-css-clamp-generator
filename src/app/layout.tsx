export const metadata = {
  title: 'CSS Clamp Generator',
  description: 'Visual builder for fluid CSS clamp functions with live breakpoint preview',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-archivo">{children}</body>
    </html>
  )
}