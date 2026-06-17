import { I_vAdmin } from "../interfaces/I_vAdmin.js";
import Cl_mSolicitudImpresion from "../models/Cl_mSolicitudImpresion.js";

export default class Cl_vAdmin implements I_vAdmin {
    private tablaCuerpo: HTMLTableSectionElement;
    private selServicioAnalizar: HTMLSelectElement | null = null;
    private spanPorcentaje: HTMLElement | null = null;
    private divIngresoServicio: HTMLElement | null = null;
    private divCantidadServicio: HTMLElement | null = null;
    private divTotalVerificando: HTMLElement | null = null;
    private divPromedioDisponibles: HTMLElement | null = null;
    private manejadorCambioEstado: ((id: string, nuevoEstado: string) => void) | null = null;
    private manejadorSeleccionServicio: ((servicioId: string) => void) | null = null;

    constructor() {
        this.tablaCuerpo = document.getElementById("admin_tabla_cuerpo") as HTMLTableSectionElement;
        this.selServicioAnalizar = document.getElementById("sel_servicio_analizar") as HTMLSelectElement;
        this.spanPorcentaje = document.getElementById("porcentaje_servicio");
        this.divIngresoServicio = document.getElementById("ingreso_servicio");
        this.divCantidadServicio = document.getElementById("cantidad_servicio");
        this.divTotalVerificando = document.getElementById("total_verificando");
        this.divPromedioDisponibles = document.getElementById("promedio_disponibles");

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

            fila.innerHTML = `
                <td>#${solicitud.id}</td>
                <td><b>${solicitud.nombre}</b><br><small>V-${solicitud.cedula}</small></td>
                <td>${solicitud.nombreDocu}</td>
                <td>${solicitud.serviciosComoTexto()}</td>
                <td>${solicitud.cantidad} págs.</td>
                <td>$${solicitud.montoTotal.toFixed(2)}</td>
                <td>
                    <span class="badge ${this.obtenerClaseEstado(solicitud.estado)}">
                        ${solicitud.estadoTexto()}
                    </span>
                </td>
                <td>
                    <small>${solicitud.informacionPagoTexto()}</small>
                </td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-imp" data-id="${solicitud.id}" data-estado="Imprimiendo" ${solicitud.estado === 'Disponible' ? 'disabled title="No se puede imprimir una solicitud que ya está disponible"' : ''}>🖨️ Imprimir</button>
                        <button class="btn btn-sm btn-listo" data-id="${solicitud.id}" data-estado="Disponible" ${solicitud.estado === 'Disponible' ? 'disabled title="Esta solicitud ya está disponible"' : ''}>✅ Listo</button>
                    </div>
                </td>
                <td>${solicitud.fechaFormateada()}</td>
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

    public actualizarOpcionesServicio(services: { id: string; nombre: string }[]): void {
        if (!this.selServicioAnalizar) return;
        this.selServicioAnalizar.innerHTML = '<option value="">(Seleccionar servicio)</option>';
        services.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id || s.nombre;
            opt.textContent = s.nombre || s.id;
            this.selServicioAnalizar!.appendChild(opt);
        });
    }

    public mostrarPorcentaje(pct: number): void {
        if (!this.spanPorcentaje) return;
        const texto = isNaN(pct) ? '0%' : pct.toFixed(2) + '%';
        this.spanPorcentaje.textContent = texto;
    }

    public mostrarInfoServicio(_servicioId: string, ingresoTotal: number, cantidad: number): void {
        if (this.divIngresoServicio) {
            this.divIngresoServicio.textContent = `$${ingresoTotal.toFixed(2)}`;
        }
        if (this.divCantidadServicio) {
            this.divCantidadServicio.textContent = String(cantidad);
        }
    }

    public mostrarTotalVerificandoPago(total: number): void {
        if (this.divTotalVerificando) {
            this.divTotalVerificando.textContent = `$${total.toFixed(2)}`;
        }
    }

    public mostrarPromedioDisponibles(promedio: number): void {
        if (this.divPromedioDisponibles) {
            this.divPromedioDisponibles.textContent = `$${promedio.toFixed(2)}`;
        }
    }

    private asignarEventosBotones(): void {
        const filas = this.tablaCuerpo.querySelectorAll("tr");
        filas.forEach(fila => {
            const botones = fila.querySelectorAll("button[data-id]");
            botones.forEach(boton => {
                const id = boton.getAttribute("data-id") || "";
                const badge = fila.querySelector(".badge");
                if (badge && badge.textContent?.trim() === "Disponible") {
                    const btn = boton as HTMLButtonElement;
                    btn.disabled = true;
                    btn.style.opacity = "0.5";
                    btn.style.pointerEvents = "none";
                }
            });
        });

        const todosBotones = this.tablaCuerpo.querySelectorAll("button[data-id]");
        todosBotones.forEach((boton) => {
            const btn = boton as HTMLButtonElement;
            if (btn.disabled) return; 
            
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

    private obtenerClaseEstado(estado: string): string {
        switch (estado) {
            case "Verificando pago": return "badge-espera";
            case "Imprimiendo": return "badge-proceso";
            case "Disponible": return "badge-listo";
            default: return "badge-defecto";
        }
    }
}