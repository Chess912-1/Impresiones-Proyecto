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

    public porcentajeIngresosPorServicioFormateado(servicioId: string): string {
        const pct = this.porcentajeIngresosPorServicio(servicioId);
        return isNaN(pct) ? '0%' : pct.toFixed(2) + '%';
    }

    public obtenerServiciosUnicos(): { id: string; nombre: string }[] {
        const serviciosUnicos = new Map<string, { id: string; nombre: string }>();
        this.solicitudes.forEach(s => {
            const servs: any[] = (s.servicios) ? s.servicios : [];
            servs.forEach(sv => {
                const key = sv.id ?? sv.nombre;
                if (!serviciosUnicos.has(key)) {
                    serviciosUnicos.set(key, { id: sv.id ?? sv.nombre, nombre: sv.nombre ?? sv.id });
                }
            });
        });
        return Array.from(serviciosUnicos.values());
    }

 
    public obtenerIngresoYCantidadPorServicio(servicioId: string): { ingresoTotal: number; cantidadSolicitudes: number } {
        let ingresoTotal = 0;
        let cantidadSolicitudes = 0;
        
        this.solicitudes.forEach(solicitud => {
            const servicios = (solicitud.servicios) ? solicitud.servicios : [];
            const tieneServicio = servicios.some(sv => 
                (sv.id === servicioId || sv.nombre === servicioId)
            );
            
            if (tieneServicio) {
                cantidadSolicitudes++;
                servicios.forEach(sv => {
                    if (sv.id === servicioId || sv.nombre === servicioId) {
                        ingresoTotal += Number(sv.precio) * Number(sv.cantidad);
                    }
                });
            }
        });
        
        return { ingresoTotal, cantidadSolicitudes };
    }

 
    public obtenerTotalVerificandoPago(): number {
        let total = 0;
        
        this.solicitudes.forEach(solicitud => {
            if (solicitud.estado === "Verificando pago") {
                total += Number(solicitud.montoTotal) || 0;
            }
        });
        
        return total;
    }

    public obtenerPromedioDisponibles(): number {
        let total = 0;
        let cantidad = 0;
        
        this.solicitudes.forEach(solicitud => {
            if (solicitud.estado === "Disponible") {
                total += Number(solicitud.montoTotal) || 0;
                cantidad++;
            }
        });
        
        if (cantidad === 0) return 0;
        return total / cantidad;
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