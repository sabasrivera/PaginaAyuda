"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FileText, AlertCircle } from "lucide-react"

export function LoginScreen() {
  const { login } = useApp()
  const [usuario, setUsuario] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (!usuario.trim() || !password.trim()) {
      setError("Ingrese su usuario y contrasena.")
      return
    }
    const success = login(usuario.trim(), password)
    if (!success) {
      setError("Credenciales invalidas. Use 'admin' o 'cajero'.")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
            <FileText className="h-7 w-7 text-primary-foreground" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Ficha Tecnica de Recaudacion
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Sistema de consulta para cajeros
            </p>
          </div>
        </div>

        <Card className="border-border shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg text-foreground">
              Iniciar Sesion
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Ingrese sus credenciales para acceder al sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="usuario" className="text-foreground">
                  Usuario
                </Label>
                <Input
                  id="usuario"
                  type="text"
                  placeholder="Ej: admin o cajero"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  className="bg-card text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="password" className="text-foreground">
                  Contrasena
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Ingrese su contrasena"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-card text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="mt-2 w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              >
                Iniciar Sesion
              </Button>
            </form>

            <div className="mt-4 rounded-md bg-muted px-3 py-2.5 text-xs text-muted-foreground">
              <p className="font-semibold text-foreground mb-1">Credenciales de prueba:</p>
              <p>
                Administrador: <span className="font-mono font-semibold text-foreground">admin</span> / cualquier contrasena
              </p>
              <p>
                Cajero: <span className="font-mono font-semibold text-foreground">cajero</span> / cualquier contrasena
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
