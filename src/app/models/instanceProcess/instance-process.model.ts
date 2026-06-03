import { Document } from "../document/document.model";
import { Process } from "../process/process.model";
import { ProcessState } from "../processState/process-state.model";
import { User } from "../user/user.model";

/**
 * Modelo de la entidad de la instancia del proceso
 * @author jpossop
 */
export class InstanceProcess {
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
    public isReturned: boolean = false;
    public estado?: boolean;
}
