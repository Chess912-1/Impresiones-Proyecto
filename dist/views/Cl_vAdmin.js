export default class Cl_vAdmin {
    tablaCuerpo;
    selServicioAnalizar = null;
    spanPorcentaje = null;
    divIngresoServicio = null;
    divCantidadServicio = null;
    divTotalVerificando = null;
    divPromedioDisponibles = null;
    manejadorCambioEstado = null;
    manejadorSeleccionServicio = null;
    constructor() {
        this.tablaCuerpo = document.getElementById("admin_tabla_cuerpo");
        this.selServicioAnalizar = document.getElementById("sel_servicio_analizar");
        this.spanPorcentaje = document.getElementById("porcentaje_servicio");
        this.divIngresoServicio = document.getElementById("ingreso_servicio");
        this.divCantidadServicio = document.getElementById("cantidad_servicio");
        this.divTotalVerificando = document.getElementById("total_verificando");
        this.divPromedioDisponibles = document.getElementById("promedio_disponibles");
        if (this.selServicioAnalizar) {
            this.selServicioAnalizar.addEventListener('change', () => {
                const val = this.selServicioAnalizar ? this.selServicioAnalizar.value : '';
                if (this.manejadorSeleccionServicio)
                    this.manejadorSeleccionServicio(val);
            });
        }
    }
    mostrarPanelAdministrativo(solicitudes) {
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
    reportarAccionCambiarEstado(callback) {
        this.manejadorCambioEstado = callback;
    }
    reportarSeleccionServicio(callback) {
        this.manejadorSeleccionServicio = callback;
    }
    actualizarOpcionesServicio(services) {
        if (!this.selServicioAnalizar)
            return;
        this.selServicioAnalizar.innerHTML = '<option value="">(Seleccionar servicio)</option>';
        services.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id || s.nombre;
            opt.textContent = s.nombre || s.id;
            this.selServicioAnalizar.appendChild(opt);
        });
    }
    mostrarPorcentaje(pct) {
        if (!this.spanPorcentaje)
            return;
        const texto = isNaN(pct) ? '0%' : pct.toFixed(2) + '%';
        this.spanPorcentaje.textContent = texto;
    }
    mostrarInfoServicio(_servicioId, ingresoTotal, cantidad) {
        if (this.divIngresoServicio) {
            this.divIngresoServicio.textContent = `$${ingresoTotal.toFixed(2)}`;
        }
        if (this.divCantidadServicio) {
            this.divCantidadServicio.textContent = String(cantidad);
        }
    }
    mostrarTotalVerificandoPago(total) {
        if (this.divTotalVerificando) {
            this.divTotalVerificando.textContent = `$${total.toFixed(2)}`;
        }
    }
    mostrarPromedioDisponibles(promedio) {
        if (this.divPromedioDisponibles) {
            this.divPromedioDisponibles.textContent = `$${promedio.toFixed(2)}`;
        }
    }
    asignarEventosBotones() {
        const filas = this.tablaCuerpo.querySelectorAll("tr");
        filas.forEach(fila => {
            const botones = fila.querySelectorAll("button[data-id]");
            botones.forEach(boton => {
                const id = boton.getAttribute("data-id") || "";
                const badge = fila.querySelector(".badge");
                if (badge && badge.textContent?.trim() === "Disponible") {
                    const btn = boton;
                    btn.disabled = true;
                    btn.style.opacity = "0.5";
                    btn.style.pointerEvents = "none";
                }
            });
        });
        const todosBotones = this.tablaCuerpo.querySelectorAll("button[data-id]");
        todosBotones.forEach((boton) => {
            const btn = boton;
            if (btn.disabled)
                return;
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