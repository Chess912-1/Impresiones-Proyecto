export interface I_vUsuario {
    get id(): string;
    get nombre(): string;
    get tarifa(): number;      
    get cantidad(): number;   
    get fecha(): Date;  
    get numeroTelf(): number;  
    get cedula(): number;       
    get banco(): string;
    get referencia(): number;
    get estado(): string;  
    get nombreDocu(): string;
    get servicios(): any[];
    get metodoPago(): string;
    get montoTotal(): number;
    
    reportarAccionAgregar(callback: () => void): void;

    limpiarFormulario(): void;
}
