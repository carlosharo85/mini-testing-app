export class UserRepository {

    async findById(id: number) {
        return {
            id,
            name: "Carlos"
        };
    }

}