import { PlantillaSave } from '../administracionPlantillaDTO/PlantillaSave';
import { PlantillaUpdate } from '../administracionPlantillaDTO/PlantillaUpdate';
import { Template } from './../../../models/template/template.model';
export class PlantillaRequest{

  public plantillaSave?: PlantillaSave;
  public plantillaUpdate?: PlantillaUpdate;
  public plantillaData?: string;
  constructor(){}
}
