import { User } from "../user/user.model";

export class Button {

  public id? : number;
  public text?: string;
  public hidden?: boolean;
  public disabled?: boolean;
  public styleClass?: string;
  public severity?: string;
  public summary?: string;
  public detail?: string;
  public openDialog: boolean = false;
  public usersParticipateDialog: boolean = false;
  public cancelDocumentDialog: boolean = false;
  public collectSignatureDialog: boolean = false;
  public openDialogExpedientes: boolean = false;
  public cuando?: Date;
  public usuarioCrea?: User;
  public usuarioMod?: User;
  public cuandoMod?: Date;

  constructor(){}
}
