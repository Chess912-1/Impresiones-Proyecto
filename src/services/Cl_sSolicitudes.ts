import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";
import mockApi from "./Cl_sMockapi.js";

export default class Cl_sSolicitudes {

    static async obtenerSolicitudes(): Promise<any[]> {
        const respuesta = await mockApi.getTabla({ tabla: "solicitudes" }); 
        return respuesta.ok ? respuesta.tabla : [];
    }

    static async agregarSolicitud(nuevaSolicitud: Cl_mSolicitudImpresion): Promise<{ ok: boolean; mensaje: string }> {
        const respuesta = await mockApi.post({ 
            tabla: "solicitudes", 
            datos: nuevaSolicitud.toJSON() 
        });
        return respuesta;
    }

    static async actualizarEstado(id: string, datosActualizados: any): Promise<boolean> {
        const respuesta = await mockApi.put({ 
            tabla: "solicitudes", 
            id, 
            datos: { estado: datosActualizados } 
        });
        return respuesta.ok;
    }
}