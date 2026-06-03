import { ExternalDestinationType } from './../externalDestinationType/externalDestinationType';
import { Municipality } from "../municipality/municipality.model";
import { User } from "../user/user.model";

export class ExternalDestination{

  public id?: number;
  public nombre?: string;
  public sigla?: string;
  public direccion?: string;
  public municipio?: Municipality;
  public estado?: boolean;
  public cuando?: Date;
  public usuarioCrea?: User;
  public usuarioMod?: User;
  public cuandoMod?: Date;
  public tipoDestinoExterno?: ExternalDestinationType;

  constructor(){}
}
