import { User } from "../user/user.model";

/**
 * Modelo de la entidad de la categoria de la plantilla
 * @author jpossop
 */
export class TemplateCategory {
    constructor() { }

    public id?: number;
    public nombre?: string;
    public descripcion?: string;
    public estado?: boolean;
    public cuando?: Date;
    public usuarioCrea?: User;
    public usuarioMod?: User;
    public cuandoMod?: Date;
}
