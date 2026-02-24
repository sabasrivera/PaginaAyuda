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
import { LogOut, Settings, User, ChevronDown } from "lucide-react"

export function AppHeader() {
  const { user, logout, setView, view } = useApp()

  if (!user) return null

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-0 lg:px-0">
        <button
          onClick={() => setView("dashboard")}
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <div className="flex items-center">
            <img src="/logo.svg" alt="Logo" className="h-11 w-auto object-contain" />
          </div>

        </button>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 text-foreground hover:bg-muted hover:text-foreground"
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
            <DropdownMenuContent align="end" className="w-56 bg-card shadow-md border border-border rounded-md">
              {user.rol === "Administrador" && (
                <>
                  <DropdownMenuItem
                    onClick={() => setView("admin")}
                    className={
                      view === "admin"
                        ? "bg-muted text-foreground font-semibold"
                        : "text-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 ease-in-out"
                    }
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    Panel de Administracion
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}

              <div className="px-2 py-1.5 md:hidden">
                <p className="text-sm font-semibold text-foreground">
                  {user.nombre}
                </p>
                <p className="text-xs text-muted-foreground">{user.rol}</p>
              </div>
              <DropdownMenuSeparator className="md:hidden" />
              <DropdownMenuItem
                onClick={logout}
                className="text-destructive hover:bg-muted hover:text-destructive transition-colors duration-150 ease-in-out"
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
