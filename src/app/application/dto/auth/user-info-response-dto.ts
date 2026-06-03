import { Classification } from 'src/app/models/classification/classification.model';
import { Dependence } from 'src/app/models/dependence/dependence.model';
import { Rol } from 'src/app/models/rol/rol.model';

export class UserInfoResponseDTO {
  public id?: number;
  public username?: string;
  public name?: string;
  public rol?: Rol;
  public clasificacion?: Classification;
  public dependencia?: Dependence;
  public firstLogin?: boolean;
}
