import { Dependence } from "../dependence/dependence.model";
import { Trd } from "../trd/trd.model";
import { User } from "../user/user.model";

/**
 * Modelo de la entidad de dependencia trd
 * @author jpossop
 */
export class DependenceTrd{
  public id?: number;
  public dependencia?: Dependence;
  public serie?: Trd;
  public subSerie?: Trd;
}
