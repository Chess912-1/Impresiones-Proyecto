export default class Cl_vAdmin {
    tablaCuerpo;
    manejadorCambioEstado = null;
    constructor() {
        this.tablaCuerpo = document.getElementById("admin_tabla_cuerpo");
        this.selServicioAnalizar = document.getElementById("sel_servicio_analizar");
        this.spanPorcentaje = document.getElementById("porcentaje_servicio");
        if (this.selServicioAnalizar) {
            this.selServicioAnalizar.addEventListener('change', () => {
                const val = this.selServicioAnalizar ? this.selServicioAnalizar.value : '';
                if (this.manejadorSeleccionServicio) this.manejadorSeleccionServicio(val);
            });
        }
    }
    mostrarPanelAdministrativo(solicitudes) {
        this.tablaCuerpo.innerHTML = "";
        solicitudes.forEach((solicitud) => {
            const fila = document.createElement("tr");
            const id = this.getValue(solicitud, 'id') || solicitud.id || '';
            const nombre = this.getValue(solicitud, 'nombre') || '';
            const cedula = this.getValue(solicitud, 'cedula') || '';
            const nombreDocumento = this.getValue(solicitud, 'nombreDocumento') || '';
            const servicios = this.getValue(solicitud, 'servicios') || solicitud.servicios || [];
            const cantidad = this.getValue(solicitud, 'cantidad') ?? (solicitud.cantidad ?? 0);
            const montoTotal = this.getValue(solicitud, 'montoTotal') ?? (typeof solicitud.montoSolicitud === 'function' ? solicitud.montoSolicitud() : 0);
            const estado = this.getValue(solicitud, 'estado') ?? solicitud.estado;
            const metodoPago = this.getValue(solicitud, 'metodoPago') ?? solicitud.metodoPago;
            const banco = this.getValue(solicitud, 'banco') ?? solicitud.banco;
            const referencia = this.getValue(solicitud, 'referencia') ?? solicitud.referencia;
            const fecha = this.getValue(solicitud, 'fecha') ?? solicitud.fecha;

            fila.innerHTML = `
                <td>#${id}</td>
                <td><b>${nombre}</b><br><small>V-${cedula}</small></td>
                <td>${nombreDocumento}</td>
                <td>${this.renderServicios(servicios)}</td>
                <td>${cantidad} págs.</td>
                <td>$${Number(montoTotal).toFixed(2)}</td>
                <td>
                    <span class="badge ${this.obtenerClaseEstado(estado)}">
                        ${this.obtenerTextoEstado(estado)}
                    </span>
                </td>
                <td>
                    <small>${this.textFrom(metodoPago)}${(metodoPago === 'Pago móvil' ? '<br>' + this.textFrom(banco) + '<br>Ref: ' + this.textFrom(referencia) : '')}</small>
                </td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-imp" data-id="${id}" data-estado="Imprimiendo">🖨️ Imprimir</button>
                        <button class="btn btn-sm btn-listo" data-id="${id}" data-estado="Disponible">✅ Listo</button>
                    </div>
                </td>
                <td>${this.formatearFecha(fecha)}</td>
            `;
            this.tablaCuerpo.appendChild(fila);
        });
        this.asignarEventosBotones();
    }
    reportarAccionCambiarEstado(callback) {
        this.manejadorCambioEstado = callback;
    }
    reportarSeleccionServicio(callback) {
        this.manejadorSeleccionServicio = callback;
    }
    updateServiceOptions(services) {
        if (!this.selServicioAnalizar) return;
        this.selServicioAnalizar.innerHTML = '<option value="">(Seleccionar servicio)</option>';
        services.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id || s.nombre;
            opt.textContent = s.nombre || s.id;
            this.selServicioAnalizar.appendChild(opt);
        });
    }
    showPorcentaje(pct) {
        if (!this.spanPorcentaje) return;
        const texto = isNaN(pct) ? '0%' : pct.toFixed(2) + '%';
        this.spanPorcentaje.textContent = texto;
    }
    asignarEventosBotones() {
        const botones = this.tablaCuerpo.querySelectorAll("button[data-id]");
        botones.forEach((boton) => {
            boton.addEventListener("click", (e) => {
                const target = e.currentTarget;
                const id = target.getAttribute("data-id") || "";
                const nuevoEstado = target.getAttribute("data-estado") || "";
                if (this.manejadorCambioEstado && id) {
                    this.manejadorCambioEstado(id, nuevoEstado);
                }
            });
        });
    }
    getValue(obj, key) {
        if (!obj) return undefined;
        if (obj[key] !== undefined) return obj[key];
        if (obj.datos && obj.datos[key] !== undefined) return obj.datos[key];
        return undefined;
    }

    formatearFecha(fecha) {
        const d = new Date(fecha);
        if (isNaN(d.getTime())) return String(fecha);
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return `${dd}-${mm}-${yyyy}`;
    }

    obtenerTextoEstado(estado) {
        if (estado == null) return '';
        if (typeof estado === 'string' || typeof estado === 'number') return String(estado);
        if (typeof estado === 'object') {
            if ('estado' in estado) return String(estado.estado);
            return JSON.stringify(estado);
        }
        return String(estado);
    }

    textFrom(value) {
        if (value == null) return '';
        if (typeof value === 'string' || typeof value === 'number') return String(value);
        if (typeof value === 'object') {
            if ('banco' in value && 'referencia' in value) return `${value.banco} Ref: ${value.referencia}`;
            return JSON.stringify(value);
        }
        return String(value);
    }

    renderServicios(servs) {
        if (!servs || !Array.isArray(servs) || servs.length === 0) return '';
        return servs.map(s => `${s.nombre} x${s.cantidad} ($${(Number(s.precio)*Number(s.cantidad)).toFixed(2)})`).join(', ');
    }

    obtenerClaseEstado(estado) {
        switch (estado) {
            case "Verificando pago": return "badge-espera";
            case "Imprimiendo": return "badge-proceso";
            case "Disponible": return "badge-listo";
            default: return "badge-defecto";
        }
    }
}
//# sourceMappingURL=Cl_vAdmin.js.map