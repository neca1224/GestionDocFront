import { MilitaryGrade } from './../../../models/militaryGrade/military-grade.model';
import { Classification } from "src/app/models/classification/classification.model";

export class UserByDependenceDTO {
  public id?: number;
  public nombre?: string;
  public primerNombre?: string;
  public segundoNombre?: string;
  public primerApellido?: string;
  public segundoApellido?: string;
  public estado?: boolean;
  public grado?: MilitaryGrade;
  public clasificacion?: Classification;
  public pathFirma?: string;
  constructor() { }
}
