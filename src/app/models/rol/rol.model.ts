import { User } from "../user/user.model";

/**
 * Modelo de la entidad del rol
 * @author jpossop
 */
export class Rol {
    constructor() { }

    public id?: number;
    public nombre?: string;
    public descripcion?: string;
    public cuando?: Date;
    public usuarioCrea?: User;
    public cuandoMod?: Date;
    public usuarioMod?: User;
    public estado?: boolean;
}
