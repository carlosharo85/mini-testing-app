import { UserRepository } from "../repositories/user.repository";

export class UserService {

    constructor(
        private repository: UserRepository
    ) { }


    createUser = async(name: string) => {
        if (!name) {
            throw new Error("Nombre requerido");
        }

        return {
            id: 1,
            name
        }
    }


    getUser = async(id: number) => {
        if ( id <= 0) {
            throw new Error("Id invalido");
        }

        return this.repository.findById(id);
    }

}