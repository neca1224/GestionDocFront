import { Position } from "src/app/models/position/position.model";
import { User } from "src/app/models/user/user.model";

/**
 * DTO para enviar el usuario y un arreglo de los cargos
 * que tiene asignados
 */
export class UserPositionDTO {

    constructor() { }

    public cargos: Position[];
    public usuario: User;
}