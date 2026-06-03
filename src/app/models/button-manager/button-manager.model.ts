import { ProcessState } from './../processState/process-state.model';
import { User } from '../user/user.model';
import { Button } from './../button/button.model';
export class ButtonManager{

  public id?: number;
  public button?: Button;
  public procesoEstado?: ProcessState;
  public cuando?: Date;
  public usuarioCrea?: User;

  constructor(){}
}
