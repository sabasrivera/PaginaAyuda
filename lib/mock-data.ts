export type Rubro = {
  id: string
  nombre: string
  icono: string
}

export type Empresa = {
  id: string
  codigo: string
  nombre: string
  rubro: string
  rubroId: string
  trn: string
  estado: "Activo" | "Inactivo"
  numeroCliente: string
  transaccionesNoAplicadas: string[]
  monedasAceptadas: string[]
  agenciaContabiliza: string
  modificaValor: boolean
  aceptaOtrosCheques: boolean
  recibeDepositos: boolean
  buscaCodigoPorNombre: boolean
  productos: { codigo: string; nombre: string }[]
  ejemplosCodigo: { producto: string; ejemplo: string }[]
  subempresas: { codigo: string; nombre: string }[]
  condiciones: { titulo: string; condicion: string }[]
}

export type Alumno = {
  codigo: string
  nombre: string
}

export const rubros: Rubro[] = [
  { id: "edu", nombre: "Educacion", icono: "GraduationCap" },
  { id: "tel", nombre: "Telecomunicaciones", icono: "Wifi" },
  { id: "sp", nombre: "Servicios Publicos", icono: "Zap" },
  { id: "fin", nombre: "Financieros", icono: "Landmark" },
  { id: "seg", nombre: "Seguros", icono: "ShieldCheck" },
]

export const empresas: Empresa[] = [
  {
    id: "1",
    codigo: "EDU-001",
    nombre: "Universidad Nacional Autonoma de Honduras",
    rubro: "Educacion",
    rubroId: "edu",
    trn: "0801-1990-00001",
    estado: "Activo",
    numeroCliente: "CN-20451",
    transaccionesNoAplicadas: [
      "Error en monto menor a L.50.00",
      "Codigo de alumno invalido",
      "Periodo academico cerrado",
    ],
    monedasAceptadas: ["HNL", "USD"],
    agenciaContabiliza: "Agencia Central Tegucigalpa",
    modificaValor: false,
    aceptaOtrosCheques: true,
    recibeDepositos: true,
    buscaCodigoPorNombre: true,
    productos: [
      { codigo: "MAT-01", nombre: "Matricula Presencial" },
      { codigo: "MAT-02", nombre: "Matricula a Distancia" },
      { codigo: "CER-01", nombre: "Certificaciones" },
    ],
    ejemplosCodigo: [
      { producto: "MAT-01", ejemplo: "20211001234" },
      { producto: "MAT-02", ejemplo: "20211005678" },
      { producto: "CER-01", ejemplo: "CER20211001" },
    ],
    subempresas: [
      { codigo: "UNAH-VS", nombre: "UNAH Valle de Sula" },
      { codigo: "UNAH-TEC", nombre: "UNAH Tecnologica" },
      { codigo: "UNAH-CU", nombre: "UNAH Ciudad Universitaria" },
    ],
    condiciones: [
      {
        titulo: "Reglas de Mora",
        condicion:
          "Se aplica un recargo del 5% sobre el monto total si el pago se realiza despues de 15 dias calendario posteriores a la fecha limite. Despues de 30 dias, el recargo incrementa al 10%.",
      },
      {
        titulo: "Horario de Recepcion",
        condicion:
          "Los pagos se reciben de lunes a viernes de 8:00 AM a 4:00 PM. Los sabados se reciben de 8:00 AM a 12:00 PM. No se reciben pagos en dias feriados nacionales.",
      },
      {
        titulo: "Montos Minimos y Maximos",
        condicion:
          "El monto minimo de pago es de L.50.00. El monto maximo por transaccion individual es de L.500,000.00. Para montos superiores, se requiere autorizacion del supervisor de caja.",
      },
    ],
  },
  {
    id: "2",
    codigo: "EDU-002",
    nombre: "Escuela Agricola Panamericana Zamorano",
    rubro: "Educacion",
    rubroId: "edu",
    trn: "0801-1942-00015",
    estado: "Activo",
    numeroCliente: "CN-10892",
    transaccionesNoAplicadas: [
      "Moneda no aceptada",
      "Numero de cuenta inexistente",
    ],
    monedasAceptadas: ["HNL", "USD"],
    agenciaContabiliza: "Agencia Comayaguela",
    modificaValor: true,
    aceptaOtrosCheques: false,
    recibeDepositos: true,
    buscaCodigoPorNombre: false,
    productos: [
      { codigo: "COL-01", nombre: "Colegiatura Anual" },
      { codigo: "RES-01", nombre: "Residencia Estudiantil" },
    ],
    ejemplosCodigo: [
      { producto: "COL-01", ejemplo: "ZAM2024001" },
      { producto: "RES-01", ejemplo: "ZRES2024001" },
    ],
    subempresas: [],
    condiciones: [
      {
        titulo: "Politica de Pagos",
        condicion:
          "Los pagos de colegiatura deben realizarse en las fechas establecidas en el calendario academico. Pagos tardios generan un recargo de USD $50.00.",
      },
    ],
  },
  {
    id: "3",
    codigo: "TEL-001",
    nombre: "Hondutel",
    rubro: "Telecomunicaciones",
    rubroId: "tel",
    trn: "0801-1976-00032",
    estado: "Activo",
    numeroCliente: "CN-30122",
    transaccionesNoAplicadas: [
      "Linea suspendida por deuda mayor a 90 dias",
      "Numero telefonico no registrado",
    ],
    monedasAceptadas: ["HNL"],
    agenciaContabiliza: "Agencia Central Tegucigalpa",
    modificaValor: false,
    aceptaOtrosCheques: false,
    recibeDepositos: false,
    buscaCodigoPorNombre: false,
    productos: [
      { codigo: "TEL-F", nombre: "Telefonia Fija" },
      { codigo: "TEL-I", nombre: "Internet Residencial" },
    ],
    ejemplosCodigo: [
      { producto: "TEL-F", ejemplo: "22321234" },
      { producto: "TEL-I", ejemplo: "INT22321234" },
    ],
    subempresas: [],
    condiciones: [
      {
        titulo: "Reconexion",
        condicion:
          "Para reconexion de servicio se debe cancelar la totalidad del saldo pendiente mas un cargo de reconexion de L.150.00.",
      },
    ],
  },
  {
    id: "4",
    codigo: "TEL-002",
    nombre: "Tigo Honduras",
    rubro: "Telecomunicaciones",
    rubroId: "tel",
    trn: "0801-1996-00089",
    estado: "Activo",
    numeroCliente: "CN-30455",
    transaccionesNoAplicadas: [
      "Cuenta prepago no admite pagos en ventanilla",
    ],
    monedasAceptadas: ["HNL", "USD"],
    agenciaContabiliza: "Agencia San Pedro Sula",
    modificaValor: true,
    aceptaOtrosCheques: true,
    recibeDepositos: true,
    buscaCodigoPorNombre: true,
    productos: [
      { codigo: "MOV-01", nombre: "Plan Postpago Movil" },
      { codigo: "HOM-01", nombre: "Tigo Home (Cable + Internet)" },
      { codigo: "BUS-01", nombre: "Tigo Business" },
    ],
    ejemplosCodigo: [
      { producto: "MOV-01", ejemplo: "99887766" },
      { producto: "HOM-01", ejemplo: "HOM99001122" },
      { producto: "BUS-01", ejemplo: "BUS50001122" },
    ],
    subempresas: [
      { codigo: "TIGO-TGU", nombre: "Tigo Tegucigalpa" },
      { codigo: "TIGO-SPS", nombre: "Tigo San Pedro Sula" },
    ],
    condiciones: [
      {
        titulo: "Pagos Parciales",
        condicion:
          "Se aceptan pagos parciales en planes postpago. El saldo restante debe ser cancelado antes de la proxima fecha de corte para evitar suspension del servicio.",
      },
      {
        titulo: "Pagos con Cheque",
        condicion:
          "Se aceptan cheques certificados y de caja. Los cheques personales requieren verificacion y tienen un periodo de acreditacion de 48 horas habiles.",
      },
    ],
  },
  {
    id: "5",
    codigo: "SP-001",
    nombre: "ENEE (Empresa Nacional de Energia Electrica)",
    rubro: "Servicios Publicos",
    rubroId: "sp",
    trn: "0801-1957-00005",
    estado: "Activo",
    numeroCliente: "CN-50001",
    transaccionesNoAplicadas: [
      "Medidor desconectado",
      "Factura ya cancelada previamente",
    ],
    monedasAceptadas: ["HNL"],
    agenciaContabiliza: "Agencia Central Tegucigalpa",
    modificaValor: false,
    aceptaOtrosCheques: false,
    recibeDepositos: false,
    buscaCodigoPorNombre: false,
    productos: [
      { codigo: "RES", nombre: "Tarifa Residencial" },
      { codigo: "COM", nombre: "Tarifa Comercial" },
      { codigo: "IND", nombre: "Tarifa Industrial" },
    ],
    ejemplosCodigo: [
      { producto: "RES", ejemplo: "100200300400" },
      { producto: "COM", ejemplo: "COM100200300" },
      { producto: "IND", ejemplo: "IND100200300" },
    ],
    subempresas: [
      { codigo: "ENEE-N", nombre: "ENEE Zona Norte" },
      { codigo: "ENEE-S", nombre: "ENEE Zona Sur" },
      { codigo: "ENEE-C", nombre: "ENEE Zona Central" },
    ],
    condiciones: [
      {
        titulo: "Corte por Mora",
        condicion:
          "El servicio sera suspendido si la factura no es cancelada dentro de los 30 dias posteriores a la fecha de emision. La reconexion tiene un costo de L.200.00.",
      },
      {
        titulo: "Limite de Pago",
        condicion:
          "El monto maximo a recibir por transaccion es de L.100,000.00. Facturas industriales superiores a este monto requieren pago mediante transferencia bancaria.",
      },
    ],
  },
  {
    id: "6",
    codigo: "SP-002",
    nombre: "SANAA (Servicio Nacional de Acueductos)",
    rubro: "Servicios Publicos",
    rubroId: "sp",
    trn: "0801-1961-00012",
    estado: "Activo",
    numeroCliente: "CN-50234",
    transaccionesNoAplicadas: [
      "Cuenta en proceso de traspaso",
    ],
    monedasAceptadas: ["HNL"],
    agenciaContabiliza: "Agencia Comayaguela",
    modificaValor: false,
    aceptaOtrosCheques: false,
    recibeDepositos: false,
    buscaCodigoPorNombre: false,
    productos: [
      { codigo: "AGUA-R", nombre: "Agua Residencial" },
      { codigo: "AGUA-C", nombre: "Agua Comercial" },
    ],
    ejemplosCodigo: [
      { producto: "AGUA-R", ejemplo: "SA-R-001234" },
      { producto: "AGUA-C", ejemplo: "SA-C-005678" },
    ],
    subempresas: [],
    condiciones: [
      {
        titulo: "Mora y Recargos",
        condicion:
          "Se aplica 2% mensual de recargo sobre el saldo vencido. Despues de 90 dias de mora se procede a la suspension del servicio.",
      },
    ],
  },
  {
    id: "7",
    codigo: "FIN-001",
    nombre: "BAC Credomatic Honduras",
    rubro: "Financieros",
    rubroId: "fin",
    trn: "0801-1952-00045",
    estado: "Activo",
    numeroCliente: "CN-70011",
    transaccionesNoAplicadas: [
      "Tarjeta bloqueada",
      "Cuenta cerrada",
    ],
    monedasAceptadas: ["HNL", "USD"],
    agenciaContabiliza: "Agencia Central Tegucigalpa",
    modificaValor: true,
    aceptaOtrosCheques: true,
    recibeDepositos: true,
    buscaCodigoPorNombre: false,
    productos: [
      { codigo: "TC-01", nombre: "Pago Tarjeta de Credito" },
      { codigo: "PREST-01", nombre: "Pago de Prestamo" },
    ],
    ejemplosCodigo: [
      { producto: "TC-01", ejemplo: "4000-XXXX-XXXX-1234" },
      { producto: "PREST-01", ejemplo: "PR-2024-00567" },
    ],
    subempresas: [
      { codigo: "BAC-TGU", nombre: "BAC Tegucigalpa" },
      { codigo: "BAC-SPS", nombre: "BAC San Pedro Sula" },
    ],
    condiciones: [
      {
        titulo: "Pagos de Tarjeta",
        condicion:
          "El pago minimo debe realizarse antes de la fecha de corte. Pagos despues de la fecha generan intereses moratorios segun la tasa vigente del BCH mas 5 puntos porcentuales.",
      },
    ],
  },
  {
    id: "8",
    codigo: "SEG-001",
    nombre: "Seguros Atlantida",
    rubro: "Seguros",
    rubroId: "seg",
    trn: "0801-1945-00078",
    estado: "Inactivo",
    numeroCliente: "CN-80005",
    transaccionesNoAplicadas: [
      "Poliza vencida",
      "Numero de poliza no encontrado",
    ],
    monedasAceptadas: ["HNL"],
    agenciaContabiliza: "Agencia La Ceiba",
    modificaValor: false,
    aceptaOtrosCheques: false,
    recibeDepositos: false,
    buscaCodigoPorNombre: false,
    productos: [
      { codigo: "VID-01", nombre: "Seguro de Vida" },
      { codigo: "VEH-01", nombre: "Seguro Vehicular" },
    ],
    ejemplosCodigo: [
      { producto: "VID-01", ejemplo: "POL-VID-00123" },
      { producto: "VEH-01", ejemplo: "POL-VEH-00456" },
    ],
    subempresas: [],
    condiciones: [
      {
        titulo: "Renovacion de Poliza",
        condicion:
          "La poliza debe ser renovada 15 dias antes de su vencimiento. Pasada la fecha de vencimiento, se requiere una nueva evaluacion de riesgo.",
      },
    ],
  },
]

export const alumnosMock: Alumno[] = [
  { codigo: "20211001234", nombre: "Maria Fernanda Lopez Rivera" },
  { codigo: "20211001235", nombre: "Carlos Eduardo Martinez Zuniga" },
  { codigo: "20211001236", nombre: "Ana Patricia Reyes Castellanos" },
  { codigo: "20211001237", nombre: "Jose Luis Hernandez Mejia" },
  { codigo: "20211001238", nombre: "Karla Daniela Flores Avila" },
  { codigo: "20211001239", nombre: "Roberto Alejandro Cruz Pineda" },
  { codigo: "20211001240", nombre: "Mariana Isabel Santos Bonilla" },
  { codigo: "20211001241", nombre: "Fernando David Paz Rodriguez" },
]

export const usuarios = [
  { id: "1", nombre: "Ana Rodriguez", usuario: "arodriguez", rol: "Administrador", estado: "Activo" },
  { id: "2", nombre: "Carlos Mejia", usuario: "cmejia", rol: "Cajero", estado: "Activo" },
  { id: "3", nombre: "Maria Lopez", usuario: "mlopez", rol: "Cajero", estado: "Activo" },
  { id: "4", nombre: "Pedro Sanchez", usuario: "psanchez", rol: "Cajero", estado: "Inactivo" },
]
