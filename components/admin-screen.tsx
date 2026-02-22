"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { empresas, rubros, usuarios } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowLeft,
  Building2,
  FolderTree,
  Package,
  Banknote,
  Users,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react"

type AdminSection = "empresas" | "rubros" | "productos" | "monedas" | "usuarios"

const sidebarItems: { id: AdminSection; label: string; icon: React.ElementType }[] = [
  { id: "empresas", label: "Empresas", icon: Building2 },
  { id: "rubros", label: "Rubros", icon: FolderTree },
  { id: "productos", label: "Productos", icon: Package },
  { id: "monedas", label: "Monedas", icon: Banknote },
  { id: "usuarios", label: "Usuarios", icon: Users },
]

export function AdminScreen() {
  const { setView } = useApp()
  const [activeSection, setActiveSection] = useState<AdminSection>("empresas")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar - Desktop */}
      <aside className="hidden w-56 shrink-0 border-r border-border bg-sidebar lg:block">
        <div className="flex h-full flex-col">
          <div className="border-b border-sidebar-border p-4">
            <h2 className="text-sm font-bold text-sidebar-foreground">
              Panel de Administracion
            </h2>
          </div>
          <nav className="flex flex-1 flex-col gap-1 p-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              )
            })}
          </nav>
          <div className="border-t border-sidebar-border p-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("dashboard")}
              className="w-full justify-start text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Dashboard
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card lg:hidden">
        <div className="flex items-center justify-around px-1 py-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id)
                  setMobileMenuOpen(false)
                }}
                className={`flex flex-col items-center gap-0.5 rounded-md px-2 py-1.5 text-[10px] font-medium transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-muted-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-auto pb-16 lg:pb-0">
        <div className="p-4 lg:p-6">
          {/* Mobile Back */}
          <div className="mb-4 lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("dashboard")}
              className="text-muted-foreground"
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Dashboard
            </Button>
          </div>

          {/* Section Header */}
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground capitalize">
                {activeSection}
              </h2>
              <p className="text-sm text-muted-foreground">
                Administrar {activeSection} del sistema
              </p>
            </div>
            <Button
              onClick={() => setDialogOpen(true)}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
            >
              <Plus className="mr-1.5 h-4 w-4" />
              Agregar Nuevo
            </Button>
          </div>

          {/* Content */}
          {activeSection === "empresas" && <EmpresasTable />}
          {activeSection === "rubros" && <RubrosTable />}
          {activeSection === "productos" && <ProductosTable />}
          {activeSection === "monedas" && <MonedasTable />}
          {activeSection === "usuarios" && <UsuariosTable />}
        </div>
      </div>

      {/* Add Dialog */}
      <NuevaEmpresaDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  )
}

function EmpresasTable() {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border bg-muted">
            <TableHead className="text-muted-foreground font-semibold">Codigo</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Nombre</TableHead>
            <TableHead className="hidden text-muted-foreground font-semibold md:table-cell">Rubro</TableHead>
            <TableHead className="hidden text-muted-foreground font-semibold sm:table-cell">TRN</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Estado</TableHead>
            <TableHead className="text-right text-muted-foreground font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {empresas.map((e) => (
            <TableRow key={e.id} className="border-border">
              <TableCell className="font-mono font-semibold text-foreground text-sm">
                {e.codigo}
              </TableCell>
              <TableCell className="text-foreground text-sm max-w-[200px] truncate">
                {e.nombre}
              </TableCell>
              <TableCell className="hidden text-foreground text-sm md:table-cell">
                {e.rubro}
              </TableCell>
              <TableCell className="hidden font-mono text-foreground text-sm sm:table-cell">
                {e.trn}
              </TableCell>
              <TableCell>
                <Badge
                  className={
                    e.estado === "Activo"
                      ? "bg-emerald-100 text-emerald-700 text-xs"
                      : "bg-red-100 text-red-700 text-xs"
                  }
                >
                  {e.estado}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-accent"
                  >
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Editar</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Eliminar</span>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function RubrosTable() {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border bg-muted">
            <TableHead className="text-muted-foreground font-semibold">ID</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Nombre</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Icono</TableHead>
            <TableHead className="text-right text-muted-foreground font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rubros.map((r) => (
            <TableRow key={r.id} className="border-border">
              <TableCell className="font-mono font-semibold text-foreground">{r.id}</TableCell>
              <TableCell className="text-foreground">{r.nombre}</TableCell>
              <TableCell className="font-mono text-muted-foreground text-sm">{r.icono}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-accent">
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Editar</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Eliminar</span>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function ProductosTable() {
  const allProducts = empresas.flatMap((e) =>
    e.productos.map((p) => ({ ...p, empresa: e.nombre }))
  )
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border bg-muted">
            <TableHead className="text-muted-foreground font-semibold">Codigo</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Nombre</TableHead>
            <TableHead className="hidden text-muted-foreground font-semibold md:table-cell">Empresa</TableHead>
            <TableHead className="text-right text-muted-foreground font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allProducts.map((p, i) => (
            <TableRow key={i} className="border-border">
              <TableCell className="font-mono font-semibold text-foreground">{p.codigo}</TableCell>
              <TableCell className="text-foreground">{p.nombre}</TableCell>
              <TableCell className="hidden text-muted-foreground text-sm md:table-cell max-w-[200px] truncate">
                {p.empresa}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-accent">
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Editar</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Eliminar</span>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function MonedasTable() {
  const monedas = [
    { codigo: "HNL", nombre: "Lempira Hondureno", simbolo: "L" },
    { codigo: "USD", nombre: "Dolar Estadounidense", simbolo: "$" },
  ]
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border bg-muted">
            <TableHead className="text-muted-foreground font-semibold">Codigo</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Nombre</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Simbolo</TableHead>
            <TableHead className="text-right text-muted-foreground font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {monedas.map((m) => (
            <TableRow key={m.codigo} className="border-border">
              <TableCell className="font-mono font-semibold text-foreground">{m.codigo}</TableCell>
              <TableCell className="text-foreground">{m.nombre}</TableCell>
              <TableCell className="text-lg font-bold text-foreground">{m.simbolo}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-accent">
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Editar</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Eliminar</span>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function UsuariosTable() {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border bg-muted">
            <TableHead className="text-muted-foreground font-semibold">Usuario</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Nombre</TableHead>
            <TableHead className="hidden text-muted-foreground font-semibold sm:table-cell">Rol</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Estado</TableHead>
            <TableHead className="text-right text-muted-foreground font-semibold">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {usuarios.map((u) => (
            <TableRow key={u.id} className="border-border">
              <TableCell className="font-mono font-semibold text-foreground">{u.usuario}</TableCell>
              <TableCell className="text-foreground">{u.nombre}</TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge
                  className={
                    u.rol === "Administrador"
                      ? "bg-accent/10 text-accent text-xs"
                      : "bg-primary/10 text-primary text-xs"
                  }
                >
                  {u.rol}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  className={
                    u.estado === "Activo"
                      ? "bg-emerald-100 text-emerald-700 text-xs"
                      : "bg-red-100 text-red-700 text-xs"
                  }
                >
                  {u.estado}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-accent">
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Editar</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Eliminar</span>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function NuevaEmpresaDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            Registrar Nueva Empresa
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Complete los campos requeridos para agregar una nueva empresa al
            sistema.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="new-codigo" className="text-foreground">
                Codigo
              </Label>
              <Input
                id="new-codigo"
                placeholder="Ej: EDU-003"
                className="bg-card text-foreground border-border"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="new-trn" className="text-foreground">
                TRN
              </Label>
              <Input
                id="new-trn"
                placeholder="0801-XXXX-XXXXX"
                className="bg-card text-foreground border-border"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="new-nombre" className="text-foreground">
              Nombre de la Empresa
            </Label>
            <Input
              id="new-nombre"
              placeholder="Nombre completo de la empresa"
              className="bg-card text-foreground border-border"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label className="text-foreground">Rubro</Label>
              <Select>
                <SelectTrigger className="bg-card text-foreground border-border">
                  <SelectValue placeholder="Seleccionar rubro" />
                </SelectTrigger>
                <SelectContent>
                  {rubros.map((r) => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-foreground">Estado</Label>
              <Select defaultValue="Activo">
                <SelectTrigger className="bg-card text-foreground border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Activo">Activo</SelectItem>
                  <SelectItem value="Inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="new-cliente" className="text-foreground">
              Numero de Cliente
            </Label>
            <Input
              id="new-cliente"
              placeholder="CN-XXXXX"
              className="bg-card text-foreground border-border"
            />
          </div>
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-border text-foreground"
          >
            Cancelar
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          >
            Guardar Empresa
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
