import mockApi from "./Cl_sMockapi.js";
export default class Cl_sSolicitudes {
    static async obtenerSolicitudes() {
        const respuesta = await mockApi.getTabla({ tabla: "solicitudes" });
        return respuesta.ok ? respuesta.tabla : [];
    }
    static async agregarSolicitud(nuevaSolicitud) {
        const respuesta = await mockApi.post({
            tabla: "solicitudes",
            datos: nuevaSolicitud.toJSON()
        });
        return respuesta;
    }
    static async actualizarEstado(id, datosActualizados) {
        const respuesta = await mockApi.put({
            tabla: "solicitudes",
            id,
            datos: { estado: datosActualizados }
        });
        return respuesta.ok;
    }
}
//# sourceMappingURL=Cl_sSolicitudes.js.map