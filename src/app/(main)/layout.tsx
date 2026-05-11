import Navbar from '@/components/Navbar'

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <>
      <Navbar />
      <main className="p-8">
        {children}
      </main>
    </>
  )
}
