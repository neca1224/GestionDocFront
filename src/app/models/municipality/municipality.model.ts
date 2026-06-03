import { Department } from "../department/department.model";

/**
 * Modelo de la entidad de municipio
 * @author jpossop
 */
export class Municipality {
    constructor() { }

    public id?: number;
    public nombre?: string;
    public departamento?: Department;
}
