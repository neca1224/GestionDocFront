import { User } from "../user/user.model";

/**
 * Modelo de la entidad del grado
 * @author jpossop
 */
export class MilitaryGrade {
    constructor() { }

    public id?: number;
    public sigla?: string;
    public nombre?: string;
    public estado?: boolean;
    public cuando?: Date;
    public usuarioCrea?: User;
    public cuandoMod?: Date;
    public usuarioMod?: User;
}
