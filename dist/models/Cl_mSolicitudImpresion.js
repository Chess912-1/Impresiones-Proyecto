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
    _nombreDocumento;
    constructor({ id = '', nombre, tarifa, cantidad, fecha = new Date(), numeroTelf, cedula, banco = '', referencia, estado = 'Verificando pago', nombreDocumento, servicios = [], metodoPago = '', montoTotal = 0 }) {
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
        this._nombreDocumento = nombreDocumento;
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
    set nombreDocumento(nombreDocumento) { this._nombreDocumento = nombreDocumento; }
    get nombreDocumento() { return this._nombreDocumento; }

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
    toJSON() {
        return {
            nombre: this._nombre,
            tarifa: Number(this._tarifa),
            cantidad: Number(this._cantidad),
            fecha: this._fecha.toISOString(),
            numeroTelf: Number(this._numeroTelf),
            cedula: Number(this._cedula),
            banco: this._banco,
            referencia: Number(this._referencia),
            estado: this._estado,
            nombreDocumento: this._nombreDocumento,
            servicios: this._servicios,
            metodoPago: this._metodoPago,
            montoTotal: Number(this._montoTotal)
        };
    }
}
//# sourceMappingURL=Cl_mSolicitudImpresion.js.map