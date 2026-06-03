import { Document } from "../document/document.model";
import { Position } from "../position/position.model";
import { User } from "../user/user.model";

export class DocumentUserSignature{
  public id?: number;
  public documento?: Document;
  public usuarioFirma?: User;
  public cuando?: Date;
  public cargoFirma?: Position;
  constructor(){}
}
