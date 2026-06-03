import { User } from "src/app/models/user/user.model";

export class UserUpdatePasswordDTO {

    public usuario?: User;
    public oldPassword?: string;
    public newPassword?: string;
    public confirmNewPassword?: string;

    constructor() { }
}