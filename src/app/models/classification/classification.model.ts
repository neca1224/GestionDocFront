import { User } from "../user/user.model";

/**
 * Modelo de la entidad de clasificacion
 * @author jpossop
 */
export class Classification {

    public id?: number;
    public nombre?: string;
    public estado?: boolean;
    public cuando?: Date;
    public usuarioCrea?: User;
    public cuandoMod?: Date;
    public usuarioMod?: User;
    constructor() { }
}
