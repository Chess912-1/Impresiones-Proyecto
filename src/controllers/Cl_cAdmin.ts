import Cl_mCentroImpresion from "../models/Cl_mCentroImpresion.js";
import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";
import { I_vAdmin } from "../interfaces/I_vAdmin.js";
import Cl_sMockApi from "../services/Cl_sMockapi.js";
import Cl_sSolicitudes from "../services/Cl_sSolicitudes.js";

export default class Cl_cAdmin {
    private modelo: Cl_mCentroImpresion;
    private vista: I_vAdmin;

    constructor(modelo: Cl_mCentroImpresion, vista: I_vAdmin) {
        this.modelo = modelo;
        this.vista = vista;        
        this.vista.reportarAccionCambiarEstado((id: string, nuevoEstado: string) => 
            this.actualizarEstadoSolicitud(id, nuevoEstado)
        );

        this.cargarDatosDesdeNube();
    }

    async cargarDatosDesdeNube(): Promise<void> {
        const respuesta = await Cl_sMockApi.getTabla({ tabla: "solicitudes" });

        if (respuesta.ok) {
            this.modelo.solicitudes = []; 

            respuesta.tabla.forEach((item: any) => {
                const tarifaInterna = 1;
                const cantidadInterna = 1;
                
                let montoTotal = 0;
                if (item.montoTotal !== undefined && item.montoTotal !== null && item.montoTotal !== '') {
                    montoTotal = Number(item.montoTotal);
                } else if (item.servicios && Array.isArray(item.servicios)) {
                    montoTotal = item.servicios.reduce((s: any, sv: any) => s + (Number(sv.precio || 0) * Number(sv.cantidad || 1)), 0);
                }

                // Parsear fecha correctamente - MockAPI devuelve string ISO
                let fechaObj = new Date();
                if (item.fecha) {
                    const fechaParseada = new Date(item.fecha);
                    if (!isNaN(fechaParseada.getTime())) {
                        fechaObj = fechaParseada;
                    }
                }

                const solicitud = new Cl_mSolicitudImpresion({
                    id: item.id || '',
                    nombre: item.nombre || '',
                    tarifa: tarifaInterna,
                    cantidad: cantidadInterna,
                    numeroTelf: Number(item.numeroTelf) || 0,
                    cedula: Number(item.cedula) || 0,
                    banco: item.banco || '',
                    referencia: Number(item.referencia) || 0,
                    nombreDocu: item.nombreDocu || '',
                    estado: item.estado || 'Verificando pago',
                    fecha: fechaObj,
                    servicios: Array.isArray(item.servicios) ? item.servicios : [],
                    metodoPago: item.metodoPago || '',
                    montoTotal: montoTotal
                });
        
                this.modelo.agregarSolicitud(solicitud);
            });

            this.vista.mostrarPanelAdministrativo(this.modelo.solicitudes);

            this.vista.actualizarOpcionesServicio(this.modelo.obtenerServiciosUnicos());

            const totalVerificando = this.modelo.obtenerTotalVerificandoPago();
            this.vista.mostrarTotalVerificandoPago(totalVerificando);
            
            const promedioDisponibles = this.modelo.obtenerPromedioDisponibles();
            this.vista.mostrarPromedioDisponibles(promedioDisponibles);

            this.vista.reportarSeleccionServicio((servId: string) => {
                const porcentaje = this.modelo.porcentajeIngresosPorServicio(servId);
                this.vista.mostrarPorcentaje(porcentaje);
                
                const infoServicio = this.modelo.obtenerIngresoYCantidadPorServicio(servId);
                this.vista.mostrarInfoServicio(servId, infoServicio.ingresoTotal, infoServicio.cantidadSolicitudes);
            });
        }
    }

    async actualizarEstadoSolicitud(tablaId: string, nuevoEstado: string): Promise<void> {
        const solicitudLocal = this.modelo.solicitudes.find(s => s.id === tablaId);
        if (!solicitudLocal) return;

        if (solicitudLocal.estado === "Disponible") {
            alert(`No se puede cambiar el estado de la solicitud #${tablaId}. Ya está disponible.`);
            return;
        }
       
        solicitudLocal.estado = nuevoEstado;
        try {
            const resultado = await Cl_sSolicitudes.actualizarEstado(tablaId, nuevoEstado);
            
            if (resultado) {
                alert(`Orden #${tablaId} actualizada a: ${nuevoEstado}`);
                this.cargarDatosDesdeNube(); 
            } else {
                alert("No se pudo actualizar el estado en MockAPI.");
            }
        } catch (error) {
            alert("Error de conexión al modificar el registro.");
        }
    }
}