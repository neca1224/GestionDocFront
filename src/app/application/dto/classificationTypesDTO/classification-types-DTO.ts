import { Classification } from "src/app/models/classification/classification.model";

/**
 * DTO para obtener las clasificaciones ordenadas
 * por su tipo
 */
export class ClassificationTypesDTO {

    constructor() { }

    public label: string;
    public items: {
        label: string;
        value: Classification;
    }[];
}