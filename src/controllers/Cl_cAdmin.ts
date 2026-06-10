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
                const montoTotal = (item.montoTotal !== undefined && item.montoTotal !== null) ? Number(item.montoTotal) : ((item.servicios && Array.isArray(item.servicios)) ? item.servicios.reduce((s:any, sv:any) => s + (Number(sv.precio) * Number(sv.cantidad)), 0) : 0);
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

            // Preparar lista de servicios únicos para la UI de análisis
            const serviciosUnicos = new Map<string, { id: string; nombre: string }>();
            this.modelo.solicitudes.forEach(s => {
                const servs: any[] = (s.servicios) ? s.servicios : [];
                servs.forEach(sv => {
                    const key = sv.id ?? sv.nombre;
                    if (!serviciosUnicos.has(key)) {
                        serviciosUnicos.set(key, { id: sv.id ?? sv.nombre, nombre: sv.nombre ?? sv.id });
                    }
                });
            });

            const listaServicios = Array.from(serviciosUnicos.values());
            this.vista.updateServiceOptions(listaServicios);

            // Cuando el usuario seleccione un servicio, calcular y mostrar porcentaje
            this.vista.reportarSeleccionServicio((servId: string) => {
                const porcentaje = this.modelo.porcentajeIngresosPorServicio(servId);
                this.vista.showPorcentaje(porcentaje);
            });
        }
    }

    async actualizarEstadoSolicitud(tablaId: string, nuevoEstado: string): Promise<void> {
        const solicitudLocal = this.modelo.solicitudes.find(s => s.id === tablaId);
        if (!solicitudLocal) return;
       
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