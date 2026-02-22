"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FileText, LogOut, Settings, User, ChevronDown } from "lucide-react"

export function AppHeader() {
  const { user, logout, setView, view } = useApp()

  if (!user) return null

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
        <button
          onClick={() => setView("dashboard")}
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <FileText className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-bold leading-tight text-foreground">
              Ficha Tecnica
            </h1>
            <p className="text-xs leading-tight text-muted-foreground">
              Recaudacion
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          {user.rol === "Administrador" && (
            <Button
              variant={view === "admin" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("admin")}
              className={
                view === "admin"
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : "border-border text-foreground hover:bg-muted"
              }
            >
              <Settings className="mr-1.5 h-4 w-4" />
              <span className="hidden sm:inline">Panel de Administracion</span>
              <span className="sm:hidden">Admin</span>
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 text-foreground hover:bg-muted"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <User className="h-4 w-4" />
                </div>
                <div className="hidden text-left md:block">
                  <p className="text-sm font-semibold leading-tight">
                    {user.nombre}
                  </p>
                  <p className="text-xs text-muted-foreground">{user.rol}</p>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="px-2 py-1.5 md:hidden">
                <p className="text-sm font-semibold text-foreground">
                  {user.nombre}
                </p>
                <p className="text-xs text-muted-foreground">{user.rol}</p>
              </div>
              <DropdownMenuSeparator className="md:hidden" />
              <DropdownMenuItem
                onClick={logout}
                className="text-destructive focus:text-destructive"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Cerrar Sesion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
