export default class Cl_sMockapi {
    
    private static urlBase: string = "https://6a21f5ddb1d0aaf32b501450.mockapi.io";

   static async getTabla(params: { tabla: string }): Promise<{ ok: boolean; tabla: any[] }> {
        try {
            const res = await fetch(`${this.urlBase}/${params.tabla}`);
            if (!res.ok) throw new Error("Error al obtener datos");
            const data = await res.json();
            return { ok: true, tabla: data };
        } catch (error) {
            return { ok: false, tabla: [] };
        }
    }

   
    static async post(params: { tabla: string; [key: string]: any }): Promise<{ ok: boolean; mensaje: string }> {
        try {
           
            const { tabla, ...cuerpo } = params;

            const res = await fetch(`${this.urlBase}/${tabla}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(cuerpo) 
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                throw new Error(errorData.msg || "Error en el servidor");
            }

            return { ok: true, mensaje: "Datos agregados con éxito" };
        } catch (error: any) {
            return { ok: false, mensaje: error.message || "Error al agregar datos" };
        }
    }

    static async put(params: { tabla: string; id: string; datos: any }): Promise<{ ok: boolean; mensaje: string }> {
        try {
            const res = await fetch(`${this.urlBase}/${params.tabla}/${params.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(params.datos) 
            });

            if (!res.ok) throw new Error("Error al actualizar datos");
            return { ok: true, mensaje: "Datos actualizados con éxito" };
        } catch (error: any) {
            return { ok: false, mensaje: error.message || "Error al actualizar datos" };
        }
    }
}