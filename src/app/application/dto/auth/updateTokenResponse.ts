import { UserValidationStatusCode } from "src/app/enum/auth/user-validation-status-code.enum";

export class UpdateTokenResponse {
    public token?: string;
    public statusCode?: UserValidationStatusCode;
    public description?: string;
    constructor(){}
}