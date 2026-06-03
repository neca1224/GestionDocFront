import { Document } from "../document/document.model";
import { User } from "../user/user.model";

export class DocumentObservations {
    constructor() { }

    public id?: number;
    public documento?: Document;
    public observacion?: string;
    public usuarioCrea?: User;
    public cuando?: Date;
}
