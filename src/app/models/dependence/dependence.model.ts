import { Municipality } from "../municipality/municipality.model";
import { User } from "../user/user.model";

/**
 * Modelo de la entidad de la dependencia
 * @author jpossop
 */
export class Dependence {
    constructor() { }

    public id?: number;
    public codigo?: number;
    public sigla?: string;
    public nombre?: string;
    public children?: Dependence[];
    public padre?: Dependence;
    public usuarioJefe?: User;
    public usuarioJefeEncargado?: User;
    public codigoLdap?: string;
    public direccion?: string;
    public municipio?: Municipality;
    public estado?: Boolean;
    public recibirDocumentos?: Boolean;
    public usuarioRegistro?: User;
    public cuando?: Date;
    public usuarioCrea?: User;
    public cuandoMod?: Date;
    public usuarioMod?: User;
}
