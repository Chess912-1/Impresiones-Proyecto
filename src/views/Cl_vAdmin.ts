import { I_vAdmin } from "../interfaces/I_vAdmin.js";
import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";

export default class Cl_vAdmin implements I_vAdmin {
    private tablaCuerpo: HTMLTableSectionElement;
    private selServicioAnalizar: HTMLSelectElement | null = null;
    private spanPorcentaje: HTMLElement | null = null;
    private manejadorCambioEstado: ((id: string, nuevoEstado: string) => void) | null = null;
    private manejadorSeleccionServicio: ((servicioId: string) => void) | null = null;

    constructor() {
        this.tablaCuerpo = document.getElementById("admin_tabla_cuerpo") as HTMLTableSectionElement;
        this.selServicioAnalizar = document.getElementById("sel_servicio_analizar") as HTMLSelectElement;
        this.spanPorcentaje = document.getElementById("porcentaje_servicio");

        if (this.selServicioAnalizar) {
            this.selServicioAnalizar.addEventListener('change', () => {
                const val = this.selServicioAnalizar ? this.selServicioAnalizar.value : '';
                if (this.manejadorSeleccionServicio) this.manejadorSeleccionServicio(val);
            });
        }
    }

    public mostrarPanelAdministrativo(solicitudes: Cl_mSolicitudImpresion[]): void {
        this.tablaCuerpo.innerHTML = "";

        if (solicitudes.length === 0) {
            this.tablaCuerpo.innerHTML = `
                <tr>
                    <td colspan="9" class="text-center">No hay solicitudes registradas</td>
                </tr>
            `;
            return;
        }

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

    public reportarAccionCambiarEstado(callback: (id: string, nuevoEstado: string) => void): void {
        this.manejadorCambioEstado = callback;
    }

    public reportarSeleccionServicio(callback: (servicioId: string) => void): void {
        this.manejadorSeleccionServicio = callback;
    }

    public updateServiceOptions(services: { id: string; nombre: string }[]): void {
        if (!this.selServicioAnalizar) return;
        // clear existing
        this.selServicioAnalizar.innerHTML = '<option value="">(Seleccionar servicio)</option>';
        services.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id || s.nombre;
            opt.textContent = s.nombre || s.id;
            this.selServicioAnalizar!.appendChild(opt);
        });
    }

    public showPorcentaje(pct: number): void {
        if (!this.spanPorcentaje) return;
        const texto = isNaN(pct) ? '0%' : pct.toFixed(2) + '%';
        this.spanPorcentaje.textContent = texto;
    }

    private asignarEventosBotones(): void {
        const botones = this.tablaCuerpo.querySelectorAll("button[data-id]");
        botones.forEach((boton) => {
            boton.addEventListener("click", (e: Event) => {
                const target = e.currentTarget as HTMLButtonElement;
                const id = target.getAttribute("data-id") || "";
                const nuevoEstado = target.getAttribute("data-estado") || "";

                if (this.manejadorCambioEstado && id) {
                    this.manejadorCambioEstado(id, nuevoEstado);
                }
            });
        });
    }

    private getValue(obj: any, key: string): any {
        if (!obj) return undefined;
        if (obj[key] !== undefined) return obj[key];
        if (obj.datos && obj.datos[key] !== undefined) return obj.datos[key];
        return undefined;
    }

    private formatearFecha(fecha: string | Date): string {
        const d = new Date(fecha);
        if (isNaN(d.getTime())) return String(fecha);
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return `${dd}-${mm}-${yyyy}`;
    }

    private obtenerTextoEstado(estado: any): string {
        if (estado == null) return '';
        if (typeof estado === 'string' || typeof estado === 'number') return String(estado);
        if (typeof estado === 'object') {
            if ('estado' in estado) return String((estado as any).estado);
            return JSON.stringify(estado);
        }
        return String(estado);
    }

    private textFrom(value: any): string {
        if (value == null) return '';
        if (typeof value === 'string' || typeof value === 'number') return String(value);
        if (typeof value === 'object') {
            if ('banco' in value && 'referencia' in value) return `${(value as any).banco} Ref: ${(value as any).referencia}`;
            return JSON.stringify(value);
        }
        return String(value);
    }

    private obtenerClaseEstado(estado: string): string {
        switch (estado) {
            case "Verificando pago": return "badge-espera"; // rgb(7, 36, 255);
            case "Imprimiendo": return "badge-proceso";
            case "Disponible": return "badge-listo";
            default: return "badge-defecto";
        }
    }
}