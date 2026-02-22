"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { LoginScreen } from "@/components/login-screen"
import { AppHeader } from "@/components/app-header"
import { DashboardScreen } from "@/components/dashboard-screen"
import { EmpresaDetalleScreen } from "@/components/empresa-detalle-screen"
import { AdminScreen } from "@/components/admin-screen"

function AppContent() {
  const { view } = useApp()

  if (view === "login") {
    return <LoginScreen />
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      {view === "dashboard" && <DashboardScreen />}
      {view === "empresa-detalle" && <EmpresaDetalleScreen />}
      {view === "admin" && <AdminScreen />}
    </div>
  )
}

export default function Page() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
