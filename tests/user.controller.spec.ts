import { UserController } from "../src/controllers/user.controller";


describe("UserController", () => {

    let mockService: any;
    let controller: UserController;


    beforeEach(() => {
        mockService = {
            getUser: jest.fn()
        }

        controller = new UserController(mockService);
    });


    test("debe llamar servicio con id", async() => {
        mockService.getUser.mockResolvedValue({
            id: 1,
            name: "Carlos"
        });

        const req: any = {// mockeas el request
            params: {
                id: "1"
            }
        };

        const res: any = {//mockeas el response
            status: jest.fn().mockReturnThis(),// asi se usa el mock para resolver el valor del status y no perder el this del controllador
            json: jest.fn()
        }

        await controller.getUser(req, res);

        expect(mockService.getUser).toHaveBeenCalledWith(1);

        expect(res.status).toHaveBeenCalledWith(200);

        expect(res.json).toHaveBeenCalledWith({
            id: 1,
            name: "Carlos"
        });
    });
});