"use client"

import { useState, useMemo } from "react"
import { useApp } from "@/lib/app-context"
import { empresas, alumnosMock } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Search,
  Banknote,
  Building2,
  AlertTriangle,
  Package,
  FileCode,
  Building,
  ScrollText,
  UserSearch,
  ClipboardList,
} from "lucide-react"

export function EmpresaDetalleScreen() {
  const { selectedEmpresaId, setView } = useApp()
  const empresa = empresas.find((e) => e.id === selectedEmpresaId)

  const [busquedaAlumno, setBusquedaAlumno] = useState("")
  const [mostrarResultados, setMostrarResultados] = useState(false)

  const alumnosFiltrados = useMemo(() => {
    if (!busquedaAlumno.trim()) return []
    const q = busquedaAlumno.toLowerCase()
    return alumnosMock.filter(
      (a) =>
        a.nombre.toLowerCase().includes(q) ||
        a.codigo.toLowerCase().includes(q)
    )
  }, [busquedaAlumno])

  function handleBuscarAlumno(e: React.FormEvent) {
    e.preventDefault()
    setMostrarResultados(true)
  }

  if (!empresa) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
        <p className="text-muted-foreground">Empresa no encontrada.</p>
        <Button
          variant="outline"
          className="mt-4 border-border text-foreground"
          onClick={() => setView("dashboard")}
        >
          Volver al Dashboard
        </Button>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
      {/* Back */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setView("dashboard")}
        className="mb-4 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="mr-1.5 h-4 w-4" />
        Volver al listado
      </Button>

      {/* Header */}
      <div className={empresa.buscaCodigoPorNombre ? "mb-6 rounded-xl border border-border bg-card p-5" : "mb-6 rounded-xl border border-border bg-card p-5 w-full lg:max-w-3xl mx-auto"}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-foreground">
                {empresa.nombre}
              </h2>
              <Badge
                className={
                  empresa.estado === "Activo"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }
              >
                {empresa.estado}
              </Badge>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span>
                Codigo:{" "}
                <span className=" font-semibold text-foreground">
                  {empresa.codigo}
                </span>
              </span>
              <span>
                Rubro:{" "}
                <span className="font-semibold text-foreground">
                  {empresa.rubro}
                </span>
              </span>
              <span>
                No. Cliente:{" "}
                <span className=" font-semibold text-foreground">
                  {empresa.numeroCliente}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* All sections in a single scroll view - Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* Left column - Main sections */}
        <div className={empresa.buscaCodigoPorNombre ? "lg:col-span-3 flex flex-col gap-8" : "lg:col-span-5 flex flex-col gap-8 items-center"}>
          <div className={empresa.buscaCodigoPorNombre ? "" : "w-full lg:max-w-3xl"}>

            {/* ─── Section: Configuracion Transaccional ─── */}
            <SectionBlock
              icon={<Banknote className="h-4 w-4 text-accent" />}
              title="Configuracion Transaccional"
            >
              <div className="overflow-hidden rounded-lg border border-border">
                <Table>
                  <TableBody>
                    <DetailRow label="TRN Normal">
                      <span className=" font-bold text-foreground">
                        {empresa.trn}
                      </span>
                    </DetailRow>
                    <DetailRow label="Monedas Aceptadas">
                      <div className="flex flex-wrap gap-1.5">
                        {empresa.monedasAceptadas.map((m) => (
                          <Badge
                            key={m}
                            className="bg-primary/10 text-primary  font-bold px-2.5 py-0.5"
                          >
                            {m}
                          </Badge>
                        ))}
                      </div>
                    </DetailRow>
                    <DetailRow label="Agencia que Contabiliza">
                      <span className="font-semibold text-foreground">
                        {empresa.agenciaContabiliza}
                      </span>
                    </DetailRow>
                    <DetailRow label="Transacciones No Aplicadas">
                      <ul className="flex flex-col gap-1">
                        {empresa.transaccionesNoAplicadas.map((t, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-foreground"
                          >
                            <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </DetailRow>
                    <BooleanRow
                      label="Modifica valor a pagar"
                      value={empresa.modificaValor}
                    />
                    <BooleanRow
                      label="Acepta otros cheques"
                      value={empresa.aceptaOtrosCheques}
                    />
                    <BooleanRow
                      label="Recibe depositos"
                      value={empresa.recibeDepositos}
                    />
                    <BooleanRow
                      label="Busca codigo por nombre"
                      value={empresa.buscaCodigoPorNombre}
                    />
                  </TableBody>
                </Table>
              </div>
            </SectionBlock>

            {/* ─── Section: Productos Asociados ─── */}
            <SectionBlock
              icon={<Package className="h-4 w-4 text-accent" />}
              title="Productos Asociados"
            >
              <div className="overflow-hidden rounded-lg border border-border">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border bg-muted/60">
                      <TableHead className="text-muted-foreground font-semibold">
                        Codigo
                      </TableHead>
                      <TableHead className="text-muted-foreground font-semibold">
                        Nombre
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {empresa.productos.map((p) => (
                      <TableRow key={p.codigo} className="border-border">
                        <TableCell className=" font-semibold text-foreground">
                          {p.codigo}
                        </TableCell>
                        <TableCell className="text-foreground">
                          {p.nombre}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </SectionBlock>

            {/* ─── Section: Ejemplos de Codigo ─── */}
            <SectionBlock
              icon={<FileCode className="h-4 w-4 text-accent" />}
              title="Ejemplos de Codigo"
            >
              <div className="overflow-hidden rounded-lg border border-border">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border bg-muted/60">
                      <TableHead className="text-muted-foreground font-semibold">
                        Producto
                      </TableHead>
                      <TableHead className="text-muted-foreground font-semibold">
                        Ejemplo
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {empresa.ejemplosCodigo.map((e, i) => (
                      <TableRow key={i} className="border-border">
                        <TableCell className="text-foreground">
                          {e.producto}
                        </TableCell>
                        <TableCell className=" font-semibold text-foreground">
                          {e.ejemplo}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </SectionBlock>

            {/* ─── Section: Subempresas ─── */}
            {empresa.subempresas.length > 0 && (
              <SectionBlock
                icon={<Building className="h-4 w-4 text-accent" />}
                title="Subempresas Asociadas"
              >
                <div className="overflow-hidden rounded-lg border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border bg-muted/60">
                        <TableHead className="text-muted-foreground font-semibold">
                          Codigo
                        </TableHead>
                        <TableHead className="text-muted-foreground font-semibold">
                          Nombre
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {empresa.subempresas.map((s) => (
                        <TableRow key={s.codigo} className="border-border">
                          <TableCell className=" font-semibold text-foreground">
                            {s.codigo}
                          </TableCell>
                          <TableCell className="text-foreground">
                            {s.nombre}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </SectionBlock>
            )}

            {/* ─── Section: Condiciones ─── */}
            <SectionBlock
              icon={<ScrollText className="h-4 w-4 text-accent" />}
              title="Condiciones"
            >
              {empresa.condiciones.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Esta empresa no tiene condiciones especiales registradas.
                </p>
              ) : (
                <Accordion type="multiple" className="w-full">
                  {empresa.condiciones.map((c, i) => (
                    <AccordionItem
                      key={i}
                      value={`cond-${i}`}
                      className="border-border"
                    >
                      <AccordionTrigger className="text-sm font-semibold text-foreground hover:text-accent hover:no-underline">
                        {c.titulo}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                        {c.condicion}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </SectionBlock>
          </div>
        </div>

        {/* Right column - Search section */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* ─── Section: Busqueda de Clientes ─── */}
          {empresa.buscaCodigoPorNombre && (
            <SectionBlock
              icon={<UserSearch className="h-4 w-4 text-accent" />}
              title="Busqueda de Clientes / Alumnos"
            >
              <form
                onSubmit={handleBuscarAlumno}
                className="mb-4 flex flex-col gap-3"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre del cliente o alumno..."
                    value={busquedaAlumno}
                    onChange={(e) => {
                      setBusquedaAlumno(e.target.value)
                      setMostrarResultados(false)
                    }}
                    className="pl-9 bg-card text-foreground placeholder:text-muted-foreground border-border"
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                >
                  Buscar
                </Button>
              </form>

              {mostrarResultados && (
                <>
                  {alumnosFiltrados.length === 0 ? (
                    <div className="rounded-lg border border-border bg-muted py-8 text-center">
                      <Search className="mx-auto mb-2 h-8 w-8 text-muted-foreground/50" />
                      <p className="text-sm text-muted-foreground">
                        No se encontraron resultados para &ldquo;
                        {busquedaAlumno}&rdquo;
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-lg border border-border">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-border bg-muted/60">
                            <TableHead className="text-muted-foreground font-semibold">
                              Codigo Alumno
                            </TableHead>
                            <TableHead className="text-muted-foreground font-semibold">
                              Nombre
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {alumnosFiltrados.map((a) => (
                            <TableRow
                              key={a.codigo}
                              className="border-border"
                            >
                              <TableCell className=" font-semibold text-foreground">
                                {a.codigo}
                              </TableCell>
                              <TableCell className="text-foreground">
                                {a.nombre}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </>
              )}
            </SectionBlock>
          )}
        </div>
      </div>
    </main>
  )
}

/* ──────────────────────────────────────────────────────
   Reusable sub-components
   ────────────────────────────────────────────────────── */

/** Wraps every section with a consistent card, icon + title header */
function SectionBlock({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-6 rounded-sm border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        {icon}
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}

/** A single key-value row inside a two-column detail table */
function DetailRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <TableRow className="border-border">
      <TableCell className="w-1/3 align-top bg-muted/40 text-sm font-semibold text-muted-foreground">
        {label}
      </TableCell>
      <TableCell className="text-sm">{children}</TableCell>
    </TableRow>
  )
}

/** A boolean key-value row with green/red icon + badge */
function BooleanRow({ label, value }: { label: string; value: boolean }) {
  return (
    <TableRow className="border-border">
      <TableCell className="w-1/3 align-middle bg-muted/40 text-sm font-semibold text-muted-foreground">
        {label}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          {value ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          ) : (
            <XCircle className="h-4 w-4 text-destructive" />
          )}
          <Badge
            className={
              value
                ? "bg-emerald-100 text-emerald-700 text-xs"
                : "bg-red-100 text-red-700 text-xs"
            }
          >
            {value ? "Si" : "No"}
          </Badge>
        </div>
      </TableCell>
    </TableRow>
  )
}
