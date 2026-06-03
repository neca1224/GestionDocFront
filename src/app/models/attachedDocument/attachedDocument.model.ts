import { Document } from './../document/document.model';
import { User } from './../user/user.model';
export class AttachedDocument{
  public id?: number;
  public cuando?: Date;
  public usuarioCrea?: User;
  public documento?: Document;
  public path?: string;
  public nombre?: string;
  public estado?: boolean;
  public tamano?: number;
  public tipo?: string;
  constructor(){}
}
