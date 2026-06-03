import { Document } from "../document/document.model";
import { Process } from "../process/process.model";
import { ProcessState } from "../processState/process-state.model";
import { User } from "../user/user.model";

/**
 * Modelo de la entidad historial del proceso instancia
 * @author jpossop
 */
export class InstanceProcessHistory {
    constructor() { }

    public id?: number;
    public documento?: Document;
    public proceso?: Process;
    public procesoEstado?: ProcessState;
    public usuarioAsignado?: User;
    public cuando?: Date;
    public usuarioCrea?: User;
    public cuandoMod?: Date;
    public usuarioMod?: User;
}
