import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";
import Cl_sMockApi from "../services/Cl_sMockapi.js";
import Cl_sSolicitudes from "../services/Cl_sSolicitudes.js";
export default class Cl_cAdmin {
    modelo;
    vista;
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.vista.reportarAccionCambiarEstado((id, nuevoEstado) => this.actualizarEstadoSolicitud(id, nuevoEstado));
        this.cargarDatosDesdeNube();
    }
    async cargarDatosDesdeNube() {
        const respuesta = await Cl_sMockApi.getTabla({ tabla: "solicitudes" });
        if (respuesta.ok) {
            this.modelo.solicitudes = [];
            respuesta.tabla.forEach((item) => {
                const montoTotal = (item.montoTotal !== undefined && item.montoTotal !== null) ? Number(item.montoTotal) : ((item.servicios && Array.isArray(item.servicios)) ? item.servicios.reduce((s, sv) => s + (Number(sv.precio) * Number(sv.cantidad)), 0) : 0);
                const solicitud = new Cl_mSolicitudImpresion({
                    id: item.id,
                    nombre: item.nombre,
                    tarifa: Number(item.tarifa),
                    cantidad: Number(item.cantidad),
                    numeroTelf: Number(item.numeroTelf),
                    cedula: Number(item.cedula),
                    banco: item.banco ?? '',
                    referencia: item.referencia ? Number(item.referencia) : 0,
                    nombreDocumento: item.nombreDocumento,
                    estado: item.estado,
                    fecha: new Date(item.fecha),
                    servicios: item.servicios ?? [],
                    metodoPago: item.metodoPago ?? '',
                    montoTotal: montoTotal
                });
                this.modelo.agregarSolicitud(solicitud);
            });
            this.vista.mostrarPanelAdministrativo(this.modelo.solicitudes);
            const serviciosUnicos = new Map();
            this.modelo.solicitudes.forEach(s => {
                const servs = (s.servicios) ? s.servicios : [];
                servs.forEach(sv => {
                    const key = sv.id ?? sv.nombre;
                    if (!serviciosUnicos.has(key)) {
                        serviciosUnicos.set(key, { id: sv.id ?? sv.nombre, nombre: sv.nombre ?? sv.id });
                    }
                });
            });
            const listaServicios = Array.from(serviciosUnicos.values());
            this.vista.updateServiceOptions(listaServicios);
            this.vista.reportarSeleccionServicio((servId) => {
                const porcentaje = this.modelo.porcentajeIngresosPorServicio(servId);
                this.vista.showPorcentaje(porcentaje);
            });
        }
    }
    async actualizarEstadoSolicitud(tablaId, nuevoEstado) {
        const solicitudLocal = this.modelo.solicitudes.find(s => s.id === tablaId);
        if (!solicitudLocal)
            return;
        solicitudLocal.estado = nuevoEstado;
        try {
            const resultado = await Cl_sSolicitudes.actualizarEstado(tablaId, nuevoEstado);
            if (resultado) {
                alert(`Orden #${tablaId} actualizada a: ${nuevoEstado}`);
                this.cargarDatosDesdeNube();
            }
            else {
                alert("No se pudo actualizar el estado en MockAPI.");
            }
        }
        catch (error) {
            alert("Error de conexión al modificar el registro.");
        }
    }
}
//# sourceMappingURL=Cl_cAdmin.js.map