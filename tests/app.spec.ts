import request from "supertest";

import app from "../src/app";


describe("GET /users/:id", () => {

    test("debe retornar usuario", async() => {
        const response = await request(app).get("/users/1");

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            id: 1,
            name: "Carlos"
        });
    });


    test("debe retornar 400 con id invalido", async() => {
        const response = await request(app).get("/users/0");

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            message: "Id invalido"
        });
    });


    test("debe retornar 400 con id negativo", async() => {
        const response = await request(app).get("/users/-1");

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            message: "Id invalido"
        });
    });


    test("debe de crear un usuario", async() => {
        const response = await request(app).post("/users").send({ name: "Carlos" });

        expect(response.status).toBe(201);

        expect(response.body).toEqual({
            id: 1,
            name: "Carlos"
        });
    });


    test("debe retornar 400 si el nombre vacio", async() => {
        const response = await request(app).post("/users").send({ name: "" });

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            message: "Nombre requerido"
        });
    })
});