import { SafeResourceUrl } from "@angular/platform-browser";

export class MultimediaResource {

  public id?: number;
  public nombre?: string;
  public descripcion?: string;
  public estado?: boolean;
  public path?: string;
  public type?: string;
  public extension?: string;
  public cuando?: Date;
  public safeUrl?: SafeResourceUrl

  constructor(){}
}
