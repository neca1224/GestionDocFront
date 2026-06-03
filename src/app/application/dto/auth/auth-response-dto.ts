import { UserValidationStatusCode } from "src/app/enum/auth/user-validation-status-code.enum";
import { UserInfoResponseDTO } from "./user-info-response-dto";

export class AuthResponseDTO {
    public statusCode?: UserValidationStatusCode;
    public description?: string;
    public token?: string;
    public userInfo?: UserInfoResponseDTO;
}
