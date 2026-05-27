export const metadata = {
  title: 'Payments - SalonPro',
}

export default function PaymentsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Payments</h1>
        <p className="text-muted-foreground mt-2">Track and manage salon payments</p>
      </div>

      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          <p>Payments management coming soon...</p>
        </div>
      </div>
    </div>
  )
}
