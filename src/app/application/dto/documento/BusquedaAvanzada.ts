import { Dependence } from "src/app/models/dependence/dependence.model";
import { User } from "src/app/models/user/user.model";

export class BusquedaAvanzada{
  public asunto?: string;
  public fechaInicio?: Date;
  public fechaFinal?: Date;
  public radicado?: string;
  public depDestino?: Dependence;
  public elabora?: User;

  constructor(){}
}
