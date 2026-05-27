import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4">Welcome to SalonPro</h1>
      <p className="text-lg text-muted-foreground mb-8">Please select a section from the sidebar</p>
      <Link href="/dashboard" className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
        Go to Dashboard
      </Link>
    </div>
  )
}
