import { Position } from "../position/position.model";
import { User } from "../user/user.model";

/**
 * Modelo de la entidad de cargo del usuario
 * @author jpossop
 */
export class UserPosition {
  constructor() { }

  public id?: number;
  public usuario?: User;
  public cargo?: Position;
  public cuando?: Date;
  public usuarioCrea?: User;
}
