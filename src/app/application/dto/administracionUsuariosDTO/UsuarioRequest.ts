export class UsuarioRequest{
    constructor(){}

    id: number;
    username: string;
    estado: boolean;
    nombre: string;
    primerNombre?: string;
    segundoNombre?: string;
    primerApellido?: string;
    segundoApellido?: string;
    email: string;
    documento: string;
    telefono: string;
    rol: number;
    grado: number;
    dependencia: number;
    clasificacion: number;
    cargos: any[];
    pathFirma: string;
    usuarioSession: number;
    typeFirma: string;
}