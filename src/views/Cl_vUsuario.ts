import { I_vUsuario } from "../interfaces/I_vUsuario.js";

export default class Cl_vUsuario implements I_vUsuario { 
    private form: HTMLFormElement; 
    private inId: HTMLInputElement;
    private inNombre: HTMLInputElement; 
    private inTarifa: HTMLInputElement; 
    private inCantidad: HTMLInputElement; 
    private inFecha: HTMLInputElement; 
    private inNumeroTelf: HTMLInputElement; 
    private inCedula: HTMLInputElement; 
    private inBanco: HTMLSelectElement; 
    private inReferencia: HTMLInputElement;
    private inEstado: HTMLInputElement;
    private inNombreDocumento: HTMLInputElement;
    private selServicio: HTMLSelectElement;
    private inServQty: HTMLInputElement;
    private btnAddServ: HTMLButtonElement;
    private listaServicios: HTMLUListElement;
    private selMetodoPago: HTMLSelectElement;
    private paymentMobileDetails: HTMLElement;
    private serviciosAgregados: { id: string; nombre: string; precio: number; cantidad: number }[] = [];

    constructor() { 
        this.form = document.getElementById("form_solicitud") as HTMLFormElement; 
        this.inId = document.getElementById("txt_id") as HTMLInputElement; 
        this.inNombre = document.getElementById("txt_nombre") as HTMLInputElement; 
        this.inTarifa = document.getElementById("txt_tarifa") as HTMLInputElement; 
        this.inCantidad = document.getElementById("txt_cantidad") as HTMLInputElement; 
        this.inFecha = document.getElementById("date_fecha") as HTMLInputElement; 
        this.inNumeroTelf = document.getElementById("txt_numero_telf") as HTMLInputElement; 
        this.inCedula = document.getElementById("txt_cedula") as HTMLInputElement; 
        this.inBanco = document.getElementById("sel_banco") as HTMLSelectElement; 
        this.inReferencia = document.getElementById("txt_referencia") as HTMLInputElement; 
        this.inEstado = document.getElementById("txt_estado") as HTMLInputElement; 
        this.inNombreDocumento = document.getElementById("txt_nombre_doc") as HTMLInputElement;
        this.selServicio = document.getElementById("sel_servicio") as HTMLSelectElement;
        this.inServQty = document.getElementById("in_serv_qty") as HTMLInputElement;
        this.btnAddServ = document.getElementById("btn_add_serv") as HTMLButtonElement;
        this.listaServicios = document.getElementById("lista_servicios") as HTMLUListElement;
        this.selMetodoPago = document.getElementById("sel_metodo_pago") as HTMLSelectElement;
        this.paymentMobileDetails = document.getElementById("payment_mobile_details") as HTMLElement;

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

    get id(): string { return this.inId.value.trim(); } 
    get nombre(): string { return this.inNombre.value.trim(); } 
    get tarifa(): number { if (!this.inTarifa) return 5; const valor = Number(this.inTarifa.value); return isNaN(valor) || valor === 0 ? 5 : valor;}
    get cantidad(): number { if (!this.inCantidad) return 0; return Number(this.inCantidad.value) || 0; }
    get fecha(): Date { if (!this.inFecha) return new Date(); return new Date(this.inFecha.value); }
    get numeroTelf(): number { if (!this.inNumeroTelf) return 0; return Number(this.inNumeroTelf.value) || 0; }
    get cedula(): number { if (!this.inCedula) return 0; return Number(this.inCedula.value) || 0; }
    get banco(): string { if (!this.inBanco) return ''; return this.inBanco.value; }
    get referencia(): number { if (!this.inReferencia) return 0; return Number(this.inReferencia.value.trim()) || 0; }
    get estado(): string { if (!this.inEstado) return 'Verificando pago'; return this.inEstado.value.trim() || 'Verificando pago'; }
    get nombreDocu(): string { if (!this.inNombreDocumento) return ''; return this.inNombreDocumento.value.trim(); }

    get servicios(): any[] { return this.serviciosAgregados; }
    
    get metodoPago(): string { if (!this.selMetodoPago) return ''; return this.selMetodoPago.value; }
    
    get montoTotal(): number {
        return this.serviciosAgregados.reduce((total, serv) => total + (serv.precio * serv.cantidad), 0);
    }

    private agregarServicio(): void {
        if (!this.selServicio || !this.inServQty || !this.listaServicios) return;
        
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

    public reportarAccionAgregar(callback: () => void): void { 
        this.form.addEventListener("submit", (e: Event) => { 
            e.preventDefault(); 
            callback(); 
        }); 
    } 

    public limpiarFormulario(): void { 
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
