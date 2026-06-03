import { Document } from "../document/document.model";
import { DocumentOrganization } from "../documentOrganization/document-organization.model";
import { User } from "../user/user.model";

export class DocsOrganizationDoc {
    constructor () {}

    public id?: number;
    public documento?: Document;
    public organizacionDocumental?: DocumentOrganization;
    public cuando?: Date;
    public cuandoMod?: Date;
    public usuarioCrea?: User;
    public usuarioMod?: User; 
}