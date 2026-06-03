import { Document } from "../document/document.model";
import { Position } from "../position/position.model";
import { User } from "../user/user.model";

export class DocumentUserAproval{
  public id?: number;
  public documento?: Document;
  public usuarioVistoBueno?: User;
  public cuando?: Date;
  public cargoVistoBueno?: Position;
  public aprobado?: boolean;
  constructor(){}
}
