import { Document } from "src/app/models/document/document.model";
import { InstanceProcess } from "src/app/models/instanceProcess/instance-process.model";
import { Process } from "src/app/models/process/process.model";

export class DocumentoRequest{

  public procesoInstancia?: InstanceProcess;
  public documento?: Document;
  public proceso?: Process;

  constructor(){}
}
