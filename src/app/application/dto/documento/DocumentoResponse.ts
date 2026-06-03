import { Button } from 'src/app/models/button/button.model';
import { InstanceProcess } from './../../../models/instanceProcess/instance-process.model';

export class DocumentoResponse{

   public procesoInstancia?: InstanceProcess;
   public button?: Button;
   public expedienteId?: number;

   constructor(){}
}
