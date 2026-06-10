import Cl_mSolicitudImpresion from "./Cl_mSolicitudImpresion.js";

export default class Cl_mCentroImpresion {
   
    public solicitudes: Cl_mSolicitudImpresion[] = [];
    private _tarifaVigente: number;

    constructor(tarifaVigente = 1) {
        this._tarifaVigente = tarifaVigente;
    }

    set tarifa(tarifa: number) { 
        this._tarifaVigente = tarifa; 
    }
    
    get tarifa(): number { 
        return this._tarifaVigente; 
    }

  
    public agregarSolicitud(solicitud: Cl_mSolicitudImpresion): void {
        solicitud.tarifa = this._tarifaVigente;
        this.solicitudes.push(solicitud);
    }

    public porcentajeIngresosPorServicio(servicioId: string): number {
        let totalServicio = 0;
        let totalGeneral = 0;
        this.solicitudes.forEach(solicitud => {
            const servicios = (solicitud.servicios) ? solicitud.servicios : [];
            const montoSolicitud = (solicitud.montoTotal !== undefined && solicitud.montoTotal !== null)
                ? Number(solicitud.montoTotal)
                : servicios.reduce((acc, sv) => acc + (Number(sv.precio) * Number(sv.cantidad)), 0);
            totalGeneral += montoSolicitud;
            totalServicio += servicios.reduce((acc, sv) => acc + ((sv.id === servicioId || sv.nombre === servicioId) ? Number(sv.precio) * Number(sv.cantidad) : 0), 0);
        });
        if (totalGeneral === 0) return 0;
        return (totalServicio / totalGeneral) * 100;
    }


    public toJSON(): any {
        return {
            tabla: "centro_config",
            tarifaVigente: this._tarifaVigente,
            solicitudes: this.solicitudes.map(solicitud => ({
                id: solicitud.id,
                tarifa: solicitud.tarifa
            }))
        };
    }
}