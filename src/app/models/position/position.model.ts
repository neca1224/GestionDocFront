import { User } from "../user/user.model";

/**
 * Modelo de la entidad del cargo
 * @author jpossop
 */
export class Position {

    public id?: number;
    public nombre?: string;
    public nombreLdap?: string;
    public cuando?: Date;
    public usuarioCrea?: User;
    public usuarioMod?: User;
    public cuandoMod?: Date;
    public estado?: boolean;
    constructor() { }
}
