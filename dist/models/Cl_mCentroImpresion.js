export default class Cl_mCentroImpresion {
    solicitudes = [];
    _tarifaVigente;
    constructor(tarifaVigente = 1) {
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
        this.solicitudes.forEach(solicitud => {
            const servicios = (solicitud.servicios) ? solicitud.servicios : [];
            const montoSolicitud = (solicitud.montoTotal !== undefined && solicitud.montoTotal !== null)
                ? Number(solicitud.montoTotal)
                : servicios.reduce((acc, sv) => acc + (Number(sv.precio) * Number(sv.cantidad)), 0);
            totalGeneral += montoSolicitud;
            totalServicio += servicios.reduce((acc, sv) => acc + ((sv.id === servicioId || sv.nombre === servicioId) ? Number(sv.precio) * Number(sv.cantidad) : 0), 0);
        });
        if (totalGeneral === 0)
            return 0;
        return (totalServicio / totalGeneral) * 100;
    }
    porcentajeIngresosPorServicioFormateado(servicioId) {
        const pct = this.porcentajeIngresosPorServicio(servicioId);
        return isNaN(pct) ? '0%' : pct.toFixed(2) + '%';
    }
    obtenerServiciosUnicos() {
        const serviciosUnicos = new Map();
        this.solicitudes.forEach(s => {
            const servs = (s.servicios) ? s.servicios : [];
            servs.forEach(sv => {
                const key = sv.id ?? sv.nombre;
                if (!serviciosUnicos.has(key)) {
                    serviciosUnicos.set(key, { id: sv.id ?? sv.nombre, nombre: sv.nombre ?? sv.id });
                }
            });
        });
        return Array.from(serviciosUnicos.values());
    }
    obtenerIngresoYCantidadPorServicio(servicioId) {
        let ingresoTotal = 0;
        let cantidadSolicitudes = 0;
        this.solicitudes.forEach(solicitud => {
            const servicios = (solicitud.servicios) ? solicitud.servicios : [];
            const tieneServicio = servicios.some(sv => (sv.id === servicioId || sv.nombre === servicioId));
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
    obtenerTotalVerificandoPago() {
        let total = 0;
        this.solicitudes.forEach(solicitud => {
            if (solicitud.estado === "Verificando pago") {
                total += Number(solicitud.montoTotal) || 0;
            }
        });
        return total;
    }
    obtenerPromedioDisponibles() {
        let total = 0;
        let cantidad = 0;
        this.solicitudes.forEach(solicitud => {
            if (solicitud.estado === "Disponible") {
                total += Number(solicitud.montoTotal) || 0;
                cantidad++;
            }
        });
        if (cantidad === 0)
            return 0;
        return total / cantidad;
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