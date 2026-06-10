import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";
import Cl_sSolicitudes from "../services/Cl_sSolicitudes.js";
export default class Cl_cUsuario {
    vista;
    constructor(vista) {
        this.vista = vista;
        this.vista.reportarAccionAgregar(async () => {
            this.procesarSolicitud();
        });
    }
    async procesarSolicitud() {
        const servicios = this.vista.servicios || [];
        const montoServicios = servicios.reduce((sum, s) => sum + (Number(s.precio) * Number(s.cantidad)), 0);
        const montoTotal = montoServicios;

        const nuevaSolicitud = new Cl_mSolicitudImpresion({
            id: this.vista.id,
            nombre: this.vista.nombre,
            tarifa: 0,
            cantidad: this.vista.cantidad,
            numeroTelf: this.vista.numeroTelf,
            cedula: this.vista.cedula,
            banco: this.vista.banco,
            referencia: this.vista.referencia,
            nombreDocumento: this.vista.nombreDocumento,
            servicios: servicios,
            metodoPago: this.vista.metodoPago,
            montoTotal: montoTotal,
            estado: 'Verificando pago',
            fecha: this.vista.fecha
        });
        const resultado = await Cl_sSolicitudes.agregarSolicitud(nuevaSolicitud);
        if (resultado.ok) {
            alert("Solicitud enviada con éxito");
            this.vista.limpiarFormulario();
        }
        else {
            alert("Error al enviar la solicitud: " + (resultado.mensaje || "Desconocido"));
        }
    }
}
//# sourceMappingURL=Cl_cUsuario.js.map