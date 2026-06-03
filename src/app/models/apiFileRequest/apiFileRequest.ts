import { Document } from "../document/document.model";
import { User } from "../user/user.model";

export class ApiFileRequest {
  id?: number;
  path?: string;
  why?: string;
  who?: string;
  what?: string;
  fecha?: Date;
  usuario?: User;
  documento?: Document;
}
