export default class Cl_vUsuario {
    form;
    inId;
    inNombre;
    inTarifa;
    inCantidad;
    inFecha;
    inNumeroTelf;
    inCedula;
    inBanco;
    inReferencia;
    inEstado;
    inNombreDocumento;
    constructor() {
        this.form = document.getElementById("form_solicitud");
        this.inId = document.getElementById("txt_id");
        this.inNombre = document.getElementById("txt_nombre");
        this.inFecha = document.getElementById("date_fecha");
        this.inNumeroTelf = document.getElementById("txt_numero_telf");
        this.inCedula = document.getElementById("txt_cedula");
        this.inBanco = document.getElementById("sel_banco");
        this.inReferencia = document.getElementById("txt_referencia");
        this.inEstado = document.getElementById("txt_estado");
        this.inNombreDocumento = document.getElementById("txt_nombre_doc");

        // servicios UI
        this.selServicio = document.getElementById("sel_servicio");
        this.inServQty = document.getElementById("in_serv_qty");
        this.btnAddServ = document.getElementById("btn_add_serv");
        this.listaServicios = document.getElementById("lista_servicios");
        this.selMetodoPago = document.getElementById("sel_metodo_pago");
        this.paymentDetails = document.getElementById("payment_mobile_details");

        this.selectedServices = [];

        // toggle payment details when method changes
        this.selMetodoPago?.addEventListener("change", () => {
            const isPagoMovil = this.selMetodoPago.value === "Pago móvil";
            if (this.paymentDetails) this.paymentDetails.style.display = isPagoMovil ? "block" : "none";
            if (this.inBanco) this.inBanco.required = isPagoMovil;
            if (this.inReferencia) this.inReferencia.required = isPagoMovil;
            if (this.inFecha) this.inFecha.required = isPagoMovil;
        });

        this.btnAddServ?.addEventListener("click", () => {
            const id = this.selServicio.value;
            if (!id) return;
            const option = this.selServicio.querySelector(`option[value="${id}"]`);
            const nombre = option ? (option.textContent.split(' - ')[0].trim()) : "Servicio";
            const precio = Number(option?.dataset?.precio) || 0;
            const qty = Number(this.inServQty.value) || 1;
            this.addService({ id, nombre, precio, cantidad: qty });
        });

        this.listaServicios?.addEventListener("click", (e) => {
            const target = e.target;
            if (target && target.dataset && target.dataset.removeId) {
                const id = target.dataset.removeId;
                this.selectedServices = this.selectedServices.filter(s => s._uid !== id);
                this.renderSelectedServices();
            }
        });
    }
    get id() { return this.inId.value.trim(); }
    get nombre() { return this.inNombre.value.trim(); }

    get cantidad() { return this.selectedServices.reduce((sum, s) => sum + Number(s.cantidad), 0); }
    get fecha() { return new Date(this.inFecha.value); }
    get numeroTelf() { return Number(this.inNumeroTelf.value) || 0; }
    get cedula() { return Number(this.inCedula.value) || 0; }
    get banco() { return this.inBanco.value; }
    get referencia() { return Number(this.inReferencia.value.trim()) || 0; }
    get estado() { return this.inEstado.value.trim() || 'Verificando pago'; }
    get nombreDocumento() { return this.inNombreDocumento.value.trim(); }
    reportarAccionAgregar(callback) {
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            callback();
        });
    }
    limpiarFormulario() {
        this.form.reset();
        this.inFecha.value = new Date().toISOString().substring(0, 10);
        this.selectedServices = [];
        this.renderSelectedServices();
        if (this.selMetodoPago) this.selMetodoPago.value = "";
    }

    addService(serv) {
        // generate a small uid for removal
        const uid = Math.random().toString(36).substring(2, 9);
        this.selectedServices.push(Object.assign({ _uid: uid }, serv));
        this.renderSelectedServices();
    }

    renderSelectedServices() {
        if (!this.listaServicios) return;
        this.listaServicios.innerHTML = "";
        this.selectedServices.forEach(s => {
            const li = document.createElement('li');
            const total = Number(s.precio) * Number(s.cantidad) || 0;
            li.innerHTML = `${s.nombre} x${s.cantidad} - $${total.toFixed(2)} <button data-remove-id="${s._uid}">Eliminar</button>`;
            this.listaServicios.appendChild(li);
        });
    }

    get servicios() {
        return this.selectedServices.map(s => ({ id: s.id, nombre: s.nombre, precio: s.precio, cantidad: s.cantidad }));
    }

    get metodoPago() {
        return this.selMetodoPago ? this.selMetodoPago.value : "";
    }
}
//# sourceMappingURL=Cl_vUsuario.js.map