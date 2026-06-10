import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";

export interface I_vAdmin {
   
    mostrarPanelAdministrativo(solicitudes: Cl_mSolicitudImpresion[]): void;
  
    reportarAccionCambiarEstado(callback: (id: string, nuevoEstado: string) => void): void;
}