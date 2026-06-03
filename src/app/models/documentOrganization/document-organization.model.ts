import { Dependence } from "../dependence/dependence.model";
import { DocumentOrganizationClassification } from "../documentOrganizationClassification/document-organization-classification.model";
import { DocumentOrganizationType } from "../documentaryOrganizationType/documentary-organization-type.model";
import { Trd } from "../trd/trd.model";
import { User } from "../user/user.model";

export class DocumentOrganization {
    constructor() { }

    public id?: number;
    public dependencia?: Dependence;
    public serie?: Trd;
    public subSerie?: Trd;
    public clasificacionOrganizacionDoc?: DocumentOrganizationClassification;
    public tipoOrganizacionDocumental?: DocumentOrganizationType;
    public nombre?: string;
    public descripcion ?: string;
    public cuando?: Date;
    public usuarioCrea?: User;
}