import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";
import { I_vUsuario } from "../interfaces/I_vUsuario.js";
import Cl_sSolicitudes from "../services/Cl_sSolicitudes.js";

export default class Cl_cUsuario {
    private vista: I_vUsuario;

    constructor(vista: I_vUsuario) {
        this.vista = vista;
        this.vista.reportarAccionAgregar(async () => {
             this.procesarSolicitud();
        });
    }

    async procesarSolicitud(): Promise<void> {
        const nuevaSolicitud = new Cl_mSolicitudImpresion({
            id: this.vista.id,
            nombre: this.vista.nombre,
            tarifa: this.vista.tarifa,
            cantidad: this.vista.cantidad,
            numeroTelf: this.vista.numeroTelf,
            cedula: this.vista.cedula,
            banco: this.vista.banco,
            referencia: this.vista.referencia,
            nombreDocu: this.vista.nombreDocu,
            estado: 'Verificando pago',
            fecha: this.vista.fecha,
            servicios: this.vista.servicios,
            metodoPago: this.vista.metodoPago,
            montoTotal: this.vista.montoTotal
        });

        const resultado = await Cl_sSolicitudes.agregarSolicitud(nuevaSolicitud);

        if (resultado.ok) {
            alert("Solicitud enviada con éxito");
            this.vista.limpiarFormulario();
        } else {
            alert("Error al enviar la solicitud: " + (resultado.mensaje || "Desconocido"));
        }
    }
}