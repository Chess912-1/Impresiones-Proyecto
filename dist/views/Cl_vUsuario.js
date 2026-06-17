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
    selServicio;
    inServQty;
    btnAddServ;
    listaServicios;
    selMetodoPago;
    paymentMobileDetails;
    serviciosAgregados = [];
    constructor() {
        this.form = document.getElementById("form_solicitud");
        this.inId = document.getElementById("txt_id");
        this.inNombre = document.getElementById("txt_nombre");
        this.inTarifa = document.getElementById("txt_tarifa");
        this.inCantidad = document.getElementById("txt_cantidad");
        this.inFecha = document.getElementById("date_fecha");
        this.inNumeroTelf = document.getElementById("txt_numero_telf");
        this.inCedula = document.getElementById("txt_cedula");
        this.inBanco = document.getElementById("sel_banco");
        this.inReferencia = document.getElementById("txt_referencia");
        this.inEstado = document.getElementById("txt_estado");
        this.inNombreDocumento = document.getElementById("txt_nombre_doc");
        this.selServicio = document.getElementById("sel_servicio");
        this.inServQty = document.getElementById("in_serv_qty");
        this.btnAddServ = document.getElementById("btn_add_serv");
        this.listaServicios = document.getElementById("lista_servicios");
        this.selMetodoPago = document.getElementById("sel_metodo_pago");
        this.paymentMobileDetails = document.getElementById("payment_mobile_details");
        // Configurar evento para mostrar/ocultar detalles de pago móvil
        if (this.selMetodoPago) {
            this.selMetodoPago.addEventListener('change', () => {
                if (this.paymentMobileDetails) {
                    this.paymentMobileDetails.style.display =
                        this.selMetodoPago.value === 'Pago móvil' ? 'block' : 'none';
                }
            });
        }
        // Configurar evento para agregar servicios
        if (this.btnAddServ) {
            this.btnAddServ.addEventListener('click', () => this.agregarServicio());
        }
    }
    get id() { return this.inId.value.trim(); }
    get nombre() { return this.inNombre.value.trim(); }
    get tarifa() { if (!this.inTarifa)
        return 5; const valor = Number(this.inTarifa.value); return isNaN(valor) || valor === 0 ? 5 : valor; }
    get cantidad() { if (!this.inCantidad)
        return 0; return Number(this.inCantidad.value) || 0; }
    get fecha() { if (!this.inFecha)
        return new Date(); return new Date(this.inFecha.value); }
    get numeroTelf() { if (!this.inNumeroTelf)
        return 0; return Number(this.inNumeroTelf.value) || 0; }
    get cedula() { if (!this.inCedula)
        return 0; return Number(this.inCedula.value) || 0; }
    get banco() { if (!this.inBanco)
        return ''; return this.inBanco.value; }
    get referencia() { if (!this.inReferencia)
        return 0; return Number(this.inReferencia.value.trim()) || 0; }
    get estado() { if (!this.inEstado)
        return 'Verificando pago'; return this.inEstado.value.trim() || 'Verificando pago'; }
    get nombreDocu() { if (!this.inNombreDocumento)
        return ''; return this.inNombreDocumento.value.trim(); }
    get servicios() { return this.serviciosAgregados; }
    get metodoPago() { if (!this.selMetodoPago)
        return ''; return this.selMetodoPago.value; }
    get montoTotal() {
        return this.serviciosAgregados.reduce((total, serv) => total + (serv.precio * serv.cantidad), 0);
    }
    agregarServicio() {
        if (!this.selServicio || !this.inServQty || !this.listaServicios)
            return;
        const selectedOption = this.selServicio.options[this.selServicio.selectedIndex];
        if (!selectedOption || selectedOption.value === '') {
            alert('Seleccione un servicio');
            return;
        }
        const cantidad = parseInt(this.inServQty.value) || 1;
        const precio = parseFloat(selectedOption.getAttribute('data-precio') || '0');
        const servicio = {
            id: selectedOption.value,
            nombre: selectedOption.text.split(' - ')[0].trim(),
            precio: precio,
            cantidad: cantidad
        };
        this.serviciosAgregados.push(servicio);
        // Actualizar lista visual
        const li = document.createElement('li');
        li.textContent = `${servicio.nombre} x${cantidad} - $${(precio * cantidad).toFixed(2)}`;
        this.listaServicios.appendChild(li);
        // Limpiar selección
        this.selServicio.value = '';
        this.inServQty.value = '1';
    }
    reportarAccionAgregar(callback) {
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            callback();
        });
    }
    limpiarFormulario() {
        this.form.reset();
        this.inFecha.value = new Date().toISOString().substring(0, 10);
        this.serviciosAgregados = [];
        if (this.listaServicios) {
            this.listaServicios.innerHTML = '';
        }
        if (this.paymentMobileDetails) {
            this.paymentMobileDetails.style.display = 'none';
        }
    }
}
//# sourceMappingURL=Cl_vUsuario.js.map