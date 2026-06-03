import { OfficialCommunications } from "src/app/models/officialCommunications/official-communications";

export class OfficialCommunicationsDTO {
    constructor() { }

    public depDestino?: string;
    public cuando?: Date;
    public listCommunications?: OfficialCommunications[];
    public docObs?: string;
    public nomCarg?: string;
}
