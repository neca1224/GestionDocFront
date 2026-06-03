import { ExternalDestination } from './../externalDestination/externalDestination';
import { Position } from "../position/position.model";
import { Classification } from "../classification/classification.model";
import { Dependence } from "../dependence/dependence.model";
import { Municipality } from "../municipality/municipality.model";
import { Trd } from "../trd/trd.model";
import { User } from "../user/user.model";

/**
 * Modelo de la entidad de documento
 * @author jpossop
 */
export class Document {

    public id?: number;
    public trd?: Trd;
    public clasificacion?: Classification;
    public asunto?: string;
    public cuando?: Date;
    public usuarioMod?: User;
    public cuandoMod?: Date;
    public numeroOficio?: string;
    public numeroPaginas?: number;
    public radicado?: string;
    public dependenciaDestino?: Dependence;
    public usuarioDestino?: User;
    public dependenciasDestino?: Dependence[];
    public lugarSuscripcion?: Municipality;
    public fechaSuscripcion?: Date;
    public descripcion?: string;
    public lineaMando?: string;
    public fechaRadicado?: Date;
    public documentoRelacionado?: Document;
    public path?: string;
    public pathManuscrito?: string;
    public type?: string;
    public extension?: string;
    public sticker?: string;
    public email?: string;
    public telefono?: string;

    // Informacion para los documentos externos
    public nombreAutorExterno?: string;
    public radicadoExterno?: string;
    public destinoExterno?: ExternalDestination;
    public gradoExterno?: string;
    public cargoExterno?: string;
    //

    public cargoAsignado?: Position;
    public cargoElabora?: Position;
    public elabora?: User;
    public dependenciaElabora?: Dependence;
    public firma?: User;
    public isCopy?: boolean;
    public docRelated?: number;

    constructor() { }
}
