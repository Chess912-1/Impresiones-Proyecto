export default class Cl_mCentroImpresion {
    solicitudes = [];
    _tarifaVigente;
    constructor(tarifaVigente = 10) {
        this._tarifaVigente = tarifaVigente;
    }
    set tarifa(tarifa) {
        this._tarifaVigente = tarifa;
    }
    get tarifa() {
        return this._tarifaVigente;
    }
    agregarSolicitud(solicitud) {
        solicitud.tarifa = this._tarifaVigente;
        this.solicitudes.push(solicitud);
    }
    porcentajeIngresosPorServicio(servicioId) {
        let totalServicio = 0;
        let totalGeneral = 0;
        this.solicitudes.forEach((solicitud) => {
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

    toJSON() {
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
//# sourceMappingURL=Cl_mCentroImpresion.js.map