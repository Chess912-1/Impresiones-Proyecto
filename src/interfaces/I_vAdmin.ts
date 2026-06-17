import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";

export interface I_vAdmin {
   
    mostrarPanelAdministrativo(solicitudes: Cl_mSolicitudImpresion[]): void;
   
    reportarAccionCambiarEstado(callback: (id: string, nuevoEstado: string) => void): void;

    actualizarOpcionesServicio(services: { id: string; nombre: string }[]): void;

    reportarSeleccionServicio(callback: (servicioId: string) => void): void;

    mostrarPorcentaje(pct: number): void;

    mostrarInfoServicio(servicioId: string, ingresoTotal: number, cantidad: number): void;
    
    mostrarTotalVerificandoPago(total: number): void;
    
    mostrarPromedioDisponibles(promedio: number): void;
}
