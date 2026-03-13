import { AppSidebar } from '@/components/layout/AppSidebar'

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--color-bg-page)' }}>
      <AppSidebar />
      <main className="flex flex-1 flex-col overflow-hidden" style={{ background: 'var(--color-bg-container)' }}>
        {children}
      </main>
    </div>
  )
}
