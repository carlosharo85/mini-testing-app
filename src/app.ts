import express from "express";

import { UserController } from "./controllers/user.controller";
import { UserRepository } from "./repositories/user.repository";
import { UserService } from "./services/user.service";


const repository = new UserRepository();
const service = new UserService(repository);
const controller = new UserController(service);

const app = express();


app.use(express.json());


app.post("/users",
    controller.createUser
);

app.get("/users/:id",
    controller.getUser
);

export default app;