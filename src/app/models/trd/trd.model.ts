import { User } from "../user/user.model";

/**
 * Modelo de la entidad de la trd
 * @author jpossop
 */
export class Trd {
    constructor() { }

    public id?: number;
    public nombre?: string;
    public codigo?: string;
    public children?: Trd[];
    public serie?: Trd;
    public estado?: boolean;
    public cuando?: Date;
    public usuarioCrea?: User;
    public usuarioMod?: User;
    public cuandoMod?: Date;
    public tipoDocumento?: DocumentType;
    public plazo?: number;
    public tipologia?: string;
    public concepto?: string;
}
