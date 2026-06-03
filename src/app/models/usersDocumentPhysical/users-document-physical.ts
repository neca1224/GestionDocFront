import { Document } from "../document/document.model";
import { User } from "../user/user.model";

/**
 * Modelo de la entidad de UsuariosDocumentoFisico
 * @author jpossop
 */
export class UsersDocumentPhysical {
    constructor() { }

    public id?: number;
    public usuarioParticipa?: User;
    public documento?: Document;
}
