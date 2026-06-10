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
    } 

    get id(): string { return this.inId.value.trim(); } 
    get nombre(): string { return this.inNombre.value.trim(); } 
    get tarifa(): number { const valor = Number(this.inTarifa.value); return isNaN(valor) || valor === 0 ? 5 : valor;}
    get cantidad(): number { return Number(this.inCantidad.value) || 0; } 
    get fecha(): Date { return new Date(this.inFecha.value); } 
    get numeroTelf(): number { return Number(this.inNumeroTelf.value) || 0; } 
    get cedula(): number { return Number(this.inCedula.value) || 0; } 
    get banco(): string { return this.inBanco.value; } 
    get referencia(): number { return Number(this.inReferencia.value.trim()) || 0; } 
    get estado(): string { return this.inEstado.value.trim() || 'Verificando pago'; } 
    get nombreDocumento(): string { return this.inNombreDocumento.value.trim(); } 

    public reportarAccionAgregar(callback: () => void): void { 
        this.form.addEventListener("submit", (e: Event) => { 
            e.preventDefault(); 
            callback(); 
        }); 
    } 

    public limpiarFormulario(): void { 
        this.form.reset(); 
        this.inFecha.value = new Date().toISOString().substring(0, 10); 
    }
}
