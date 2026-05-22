import { Request, Response } from "express";
import { UserService } from "../services/user.service";


export class UserController{

    constructor(
        private service: UserService
    ) { }


    createUser = async(req: Request, res: Response) => {
        try {
            const { name } = req.body;
            const user = await this.service.createUser(name);

            return res.status(201).json(user);
        } catch(error: any) {
            return res.status(400).json({
                message: error.message
            })
        }
    }


    getUser = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);

            const user = await this.service.getUser(id);

            return res.status(200).json(user);
        } catch(error: any) {
            return res.status(400).json({
                message: error.message
            })
        }
    }
}