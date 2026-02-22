"use client"

import { useState, useMemo } from "react"
import { useApp } from "@/lib/app-context"
import { empresas, rubros } from "@/lib/mock-data"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Search,
  GraduationCap,
  Wifi,
  Zap,
  Landmark,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Wifi,
  Zap,
  Landmark,
  ShieldCheck,
}

export function DashboardScreen() {
  const { selectEmpresa } = useApp()
  const [busqueda, setBusqueda] = useState("")

  const empresasFiltradas = useMemo(() => {
    if (!busqueda.trim()) return empresas
    const q = busqueda.toLowerCase()
    return empresas.filter(
      (e) =>
        e.nombre.toLowerCase().includes(q) ||
        e.codigo.toLowerCase().includes(q)
    )
  }, [busqueda])

  const rubrosFiltrados = useMemo(() => {
    const rubroIdsConEmpresas = new Set(empresasFiltradas.map((e) => e.rubroId))
    return rubros.filter((r) => rubroIdsConEmpresas.has(r.id))
  }, [empresasFiltradas])

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
      {/* Search */}
      <div className="mb-8">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-3 text-center text-xl font-bold text-foreground">
            Consultar Ficha Tecnica
          </h2>
          <p className="mb-4 text-center text-sm text-muted-foreground">
            Busque por codigo o nombre de empresa para ver su informacion de
            cobro
          </p>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar por codigo o nombre de empresa..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="h-12 bg-card pl-11 text-base text-foreground placeholder:text-muted-foreground shadow-sm border-border focus-visible:ring-accent"
            />
          </div>
        </div>
      </div>

      {/* Results by Rubro */}
      {rubrosFiltrados.length === 0 ? (
        <div className="py-16 text-center">
          <Search className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
          <p className="text-lg font-semibold text-foreground">
            Sin resultados
          </p>
          <p className="text-sm text-muted-foreground">
            No se encontraron empresas que coincidan con su busqueda.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {rubrosFiltrados.map((rubro) => {
            const Icon = iconMap[rubro.icono] || Zap
            const empresasRubro = empresasFiltradas.filter(
              (e) => e.rubroId === rubro.id
            )

            return (
              <section key={rubro.id}>
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {rubro.nombre}
                  </h3>
                  <Badge
                    variant="secondary"
                    className="bg-secondary text-secondary-foreground text-xs"
                  >
                    {empresasRubro.length}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {empresasRubro.map((empresa) => {
                    const RubroIcon = iconMap[
                      rubros.find((r) => r.id === empresa.rubroId)?.icono || ""
                    ] || Zap

                    return (
                      <Card
                        key={empresa.id}
                        className="group cursor-pointer border-border bg-card transition-all hover:border-accent hover:shadow-md"
                        onClick={() => selectEmpresa(empresa.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-accent/15">
                              <RubroIcon className="h-5 w-5 text-primary group-hover:text-accent" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono font-semibold text-muted-foreground">
                                  {empresa.codigo}
                                </span>
                                <Badge
                                  variant={
                                    empresa.estado === "Activo"
                                      ? "default"
                                      : "secondary"
                                  }
                                  className={
                                    empresa.estado === "Activo"
                                      ? "bg-emerald-100 text-emerald-700 text-[10px] px-1.5 py-0"
                                      : "bg-secondary text-[#8a8a8a] text-[10px] px-1.5 py-0"
                                  }
                                >
                                  {empresa.estado}
                                </Badge>
                              </div>
                              <h4 className="mt-1 text-sm font-bold leading-snug text-foreground group-hover:text-accent transition-colors">
                                {empresa.nombre}
                              </h4>
                              <p className="mt-1.5 text-xs text-muted-foreground">
                                TRN:{" "}
                                <span className="font-mono font-semibold text-foreground">
                                  {empresa.trn}
                                </span>
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </main>
  )
}
