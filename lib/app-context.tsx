"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type UserRole = "Administrador" | "Cajero"

export type AppView =
  | "login"
  | "dashboard"
  | "empresa-detalle"
  | "admin"

interface User {
  nombre: string
  usuario: string
  rol: UserRole
}

interface AppState {
  view: AppView
  user: User | null
  selectedEmpresaId: string | null
  setView: (view: AppView) => void
  login: (usuario: string, password: string) => boolean
  logout: () => void
  selectEmpresa: (id: string) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<AppView>("login")
  const [user, setUser] = useState<User | null>(null)
  const [selectedEmpresaId, setSelectedEmpresaId] = useState<string | null>(
    null
  )

  function login(usuario: string, _password: string): boolean {
    if (usuario === "admin") {
      setUser({
        nombre: "Ana Rodriguez",
        usuario: "admin",
        rol: "Administrador",
      })
      setView("dashboard")
      return true
    }
    if (usuario === "cajero") {
      setUser({
        nombre: "Carlos Mejia",
        usuario: "cajero",
        rol: "Cajero",
      })
      setView("dashboard")
      return true
    }
    return false
  }

  function logout() {
    setUser(null)
    setSelectedEmpresaId(null)
    setView("login")
  }

  function selectEmpresa(id: string) {
    setSelectedEmpresaId(id)
    setView("empresa-detalle")
  }

  return (
    <AppContext.Provider
      value={{
        view,
        user,
        selectedEmpresaId,
        setView,
        login,
        logout,
        selectEmpresa,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
