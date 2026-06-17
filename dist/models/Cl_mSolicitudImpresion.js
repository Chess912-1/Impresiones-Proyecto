export default class Cl_mSolicitudImpresion {
    _id;
    _nombre;
    _tarifa;
    _cantidad;
    _fecha;
    _numeroTelf;
    _cedula;
    _banco;
    _referencia;
    _estado;
    _nombreDocu;
    _servicios;
    _metodoPago;
    _montoTotal;
    constructor({ id = '', nombre, tarifa, cantidad, fecha = new Date(), numeroTelf, cedula, banco = '', referencia, estado = 'Verificando pago', nombreDocu, servicios = [], metodoPago = '', montoTotal = 0 }) {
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
    set id(id) { this._id = id; }
    get id() { return this._id; }
    set nombre(nombre) { this._nombre = nombre; }
    get nombre() { return this._nombre; }
    set tarifa(tarifa) { this._tarifa = tarifa; }
    get tarifa() { return this._tarifa; }
    set cantidad(cantidad) { this._cantidad = cantidad; }
    get cantidad() { return this._cantidad; }
    set fecha(fecha) { this._fecha = fecha; }
    get fecha() { return this._fecha; }
    set numeroTelf(numeroTelf) { this._numeroTelf = numeroTelf; }
    get numeroTelf() { return this._numeroTelf; }
    set cedula(cedula) { this._cedula = cedula; }
    get cedula() { return this._cedula; }
    set banco(banco) { this._banco = banco; }
    get banco() { return this._banco; }
    set referencia(referencia) { this._referencia = referencia; }
    get referencia() { return this._referencia; }
    set estado(estado) { this._estado = estado; }
    get estado() { return this._estado; }
    set nombreDocu(nombreDocu) { this._nombreDocu = nombreDocu; }
    get nombreDocu() { return this._nombreDocu; }
    set servicios(servicios) { this._servicios = servicios; }
    get servicios() { return this._servicios; }
    set metodoPago(metodoPago) { this._metodoPago = metodoPago; }
    get metodoPago() { return this._metodoPago; }
    set montoTotal(monto) { this._montoTotal = monto; }
    get montoTotal() { return this._montoTotal; }
    fechaDelPago() {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return this._fecha.toLocaleDateString('es-ES', options);
    }
    montoSolicitud() {
        return this._tarifa * this._cantidad;
    }
    serviciosComoTexto() {
        if (!this._servicios || !Array.isArray(this._servicios) || this._servicios.length === 0)
            return '<span class="text-muted">—</span>';
        return this._servicios
            .map((s) => {
            if (typeof s === 'string')
                return s;
            if (typeof s === 'object' && s !== null) {
                // Si el objeto tiene 'nombre', usarlo; si no, usar 'id' o 'servicio'
                if (s.nombre)
                    return s.nombre;
                if (s.id)
                    return s.id;
                if (s.servicio)
                    return s.servicio;
                if (s.descripcion)
                    return s.descripcion;
                // Si es el formato que guardamos (con id, nombre, precio, cantidad)
                if (s.id && s.nombre)
                    return `${s.nombre}`;
                return JSON.stringify(s);
            }
            return String(s);
        })
            .join(', ');
    }
    informacionPagoTexto() {
        let texto = this._metodoPago || '';
        if (this._metodoPago === 'Pago móvil') {
            texto += '<br>' + (this._banco || '') + '<br>Ref: ' + (this._referencia || '');
        }
        return texto;
    }
    fechaFormateada() {
        const d = new Date(this._fecha);
        if (isNaN(d.getTime()))
            return String(this._fecha);
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return `${dd}-${mm}-${yyyy}`;
    }
    estadoTexto() {
        if (this._estado == null)
            return '';
        return String(this._estado);
    }
    toJSON() {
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
//# sourceMappingURL=Cl_mSolicitudImpresion.js.map