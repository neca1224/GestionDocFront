import { Process } from '../process/process.model';

/**
 * Modelo de la entidad del estado del proceso
 * @author jpossop
 */
export class ProcessState {
  constructor() {}

  public id?: number;
  public nombre?: string;
  public descripcion?: string;
  public proceso?: Process;
  public indicativo?: string;
}
