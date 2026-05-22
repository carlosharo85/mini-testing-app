import { UserService } from "../src/services/user.service";

describe("UserService", () => {

    let mockRepo: any;// para preparar un mock
    let service: UserService;


    beforeEach(() => {
        mockRepo = {
            findById: jest.fn()// crea una funcion falsa para la funcion de findById ( que es emular al repositorio )
        };

        service = new UserService(mockRepo);
    });


    test("debe retornar usuario", async() => {
        mockRepo.findById.mockResolvedValue({// mockResolvedValue: cuando se mande llamar la funcion; regresaras el siguiente valor
            id: 1,
            name: "Carlos"
        });

        const resultado = await service.getUser(1);

        expect(resultado.name).toBe("Carlos");
    });


    test("debe llamar repository con id correcto", async() => {
        mockRepo.findById.mockResolvedValue({
            id: 1,
            name: "Carlos"
        });

        await service.getUser(1);

        expect(mockRepo.findById).toHaveBeenCalled();// para saber si la funcion fue ejecutada

        expect(mockRepo.findById).toHaveBeenCalledWith(1);// para saber si fue ejecutada con este valor: 1

        expect(mockRepo.findById).toHaveBeenCalledTimes(1);// para saber si la funcion solo fue llamada 1 vez a la base de datos
    });


    test("debe lanzar error si id es invalido", async() => {
        await expect(service.getUser(0)).rejects.toThrow("Id invalido");// rejects.ToThrow: espera que una promesa async falle
    });


    test("debe lanzar error con id negativo", async() => {
        await expect(service.getUser(-1)).rejects.toThrow("Id invalido");
    })
});