import { Classification } from "../classification/classification.model";
import { Dependence } from "../dependence/dependence.model";
import { MilitaryGrade } from "../militaryGrade/military-grade.model";
import { Rol } from "../rol/rol.model";

/**
 * Modelo de la entidad del usuario
 * @author jpossop
 */
export class User {
    constructor() { }

    public id?: number;
    public username?: string;
    public nombre?: string;
    public primerNombre?: string;
    public segundoNombre?: string;
    public primerApellido?: string;
    public segundoApellido?: string;
    public email?: string;
    public password?: string;
    public rol?: Rol;
    public estado?: boolean;
    public cuando?: Date;
    public usuarioCrea?: User;
    public cuandoMod?: Date;
    public usuarioMod?: User;
    public documento?: number;
    public telefono?: number;
    public grado?: MilitaryGrade;
    public dependencia?: Dependence;
    public clasificacion?: Classification;
    public pathFirma?: string;
    public typeFirma?: string;
    public firmaExtension?: string;
    public firstLogin?: Boolean;
}
