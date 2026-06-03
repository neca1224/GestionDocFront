import { User } from "../user/user.model";

/**
 * Modelo de la entidad de proceso
 * @author jpossop
 */
export class Process {
    constructor() { }

    public id?: number;
    public nombre?: string;
    public descripcion?: string;
    public image?: string;
    public indicativo?: string;
    public cuando?: Date;
    public usuarioCrea?: User;
    public cuandoMod?: Date;
    public usuarioMod?: User;
    public icono?: string;
}
