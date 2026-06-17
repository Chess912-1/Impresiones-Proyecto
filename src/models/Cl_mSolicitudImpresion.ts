export default class Cl_mSolicitudImpresion {
    private _id: string;
    private _nombre: string;
    private _tarifa: number;
    private _cantidad: number;
    private _fecha: Date;
    private _numeroTelf: number;
    private _cedula: number;
    private _banco: string;
    private _referencia: number;
    private _estado: string;
    private _nombreDocu: string;
    private _servicios: any[];
    private _metodoPago: string;
    private _montoTotal: number;

    constructor({ id = '', nombre, tarifa, cantidad, fecha = new Date(), numeroTelf, cedula, banco = '', referencia, estado = 'Verificando pago', nombreDocu, servicios = [], metodoPago = '', montoTotal = 0 }:
        { id?: string; nombre: string; tarifa: number; cantidad: number; fecha?: Date; numeroTelf: number; cedula: number; banco?: string; referencia: number; estado?: string; nombreDocu: string; servicios?: any[]; metodoPago?: string; montoTotal?: number }) {
        this._id = id;
        this._nombre = nombre;
        this._tarifa = tarifa;
        this._cantidad = cantidad;
        this._fecha = fecha;
        this._numeroTelf = numeroTelf;
        this._cedula = cedula;
        this._banco = banco;
        this._referencia = referencia;
        this._estado = estado;
        this._nombreDocu = nombreDocu;
        this._servicios = servicios;
        this._metodoPago = metodoPago;
        this._montoTotal = montoTotal;
    }
    
    set id(id: string) { this._id = id; }
    get id(): string { return this._id; }

    set nombre(nombre: string) { this._nombre = nombre; }
    get nombre(): string { return this._nombre; }

    set tarifa(tarifa: number) { this._tarifa = tarifa; }
    get tarifa(): number { return this._tarifa; }

    set cantidad(cantidad: number) { this._cantidad = cantidad; }
    get cantidad(): number { return this._cantidad; }

    set fecha(fecha: Date) { this._fecha = fecha; }
    get fecha(): Date { return this._fecha; }

    set numeroTelf(numeroTelf: number) { this._numeroTelf = numeroTelf; }
    get numeroTelf(): number { return this._numeroTelf; }

    set cedula(cedula: number) { this._cedula = cedula; }
    get cedula(): number { return this._cedula; }

    set banco(banco: string) { this._banco = banco; }
    get banco(): string { return this._banco; }

    set referencia(referencia: number) { this._referencia = referencia; }
    get referencia(): number { return this._referencia; }

    set estado(estado: string) { this._estado = estado; }
    get estado(): string { return this._estado; }

    set nombreDocu(nombreDocu: string) { this._nombreDocu = nombreDocu; }
    get nombreDocu(): string { return this._nombreDocu; }

    set servicios(servicios: any[]) { this._servicios = servicios; }
    get servicios(): any[] { return this._servicios; }

    set metodoPago(metodoPago: string) { this._metodoPago = metodoPago; }
    get metodoPago(): string { return this._metodoPago; }

    set montoTotal(monto: number) { this._montoTotal = monto; }
    get montoTotal(): number { return this._montoTotal; }

    public fechaDelPago(): string {
        const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        return this._fecha.toLocaleDateString('es-ES', options);
    }

    public montoSolicitud(): number {
        return this._tarifa * this._cantidad;
    }

    public serviciosComoTexto(): string {
        if (!this._servicios || !Array.isArray(this._servicios) || this._servicios.length === 0) return '<span class="text-muted">—</span>';
        return this._servicios
            .map((s: any) => {
                if (typeof s === 'string') return s;
                if (typeof s === 'object' && s !== null) {
                    // Si el objeto tiene 'nombre', usarlo; si no, usar 'id' o 'servicio'
                    if (s.nombre) return s.nombre;
                    if (s.id) return s.id;
                    if (s.servicio) return s.servicio;
                    if (s.descripcion) return s.descripcion;
                    // Si es el formato que guardamos (con id, nombre, precio, cantidad)
                    if (s.id && s.nombre) return `${s.nombre}`;
                    return JSON.stringify(s);
                }
                return String(s);
            })
            .join(', ');
    }

    public informacionPagoTexto(): string {
        let texto = this._metodoPago || '';
        if (this._metodoPago === 'Pago móvil') {
            texto += '<br>' + (this._banco || '') + '<br>Ref: ' + (this._referencia || '');
        }
        return texto;
    }

    public fechaFormateada(): string {
        const d = new Date(this._fecha);
        if (isNaN(d.getTime())) return String(this._fecha);
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return `${dd}-${mm}-${yyyy}`;
    }

    public estadoTexto(): string {
        if (this._estado == null) return '';
        return String(this._estado);
    }

    public toJSON(): any {
        return {
            nombre: this._nombre,
            numeroTelf: Number(this._numeroTelf),
            cedula: Number(this._cedula),
            nombreDocu: this._nombreDocu,
            servicios: this._servicios,
            metodoPago: this._metodoPago,
            montoTotal: Number(this._montoTotal),
            banco: this._banco,
            referencia: Number(this._referencia),
            fecha: this._fecha.toISOString(),
            estado: this._estado
        };
    }
}