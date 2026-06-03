import { Process } from '../process/process.model';
import { TemplateCategory } from '../templateCategory/template-category.model';
import { User } from '../user/user.model';

/**
 * Modelo de la entidad de la plantilla
 * @author jpossop
 */
export class Template {
  public id?: number;
  public nombre?: string;
  public cuando?: Date;
  public usuarioCrea?: User;
  public usuarioMod?: User;
  public cuandoMod?: Date;
  public estado: boolean = true;
  public path?: string;
  public type?: string;
  public extension?: string;
  public categoria?: TemplateCategory;
  public proceso?: Process;

  constructor() { }
}
