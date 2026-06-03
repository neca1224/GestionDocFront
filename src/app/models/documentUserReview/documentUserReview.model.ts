import { Document } from "../document/document.model";
import { Position } from "../position/position.model";
import { User } from "../user/user.model";

export class DocumentUserReview{
  public id?: number;
  public documento?: Document;
  public usuarioReviso?: User;
  public cuando?: Date;
  public cargoReviso?: Position;
  constructor(){}
}
