import { CalculatorService } from "../src/services/calculator.service";

// Agrupa pruebas; todas las pruebas del servicio CalculatorService
describe("CalculatorService", () => {
    let service : CalculatorService;

    // Ejecuta antes de cada prueba; para no tener que repetir este codigo en cada test
    beforeEach(() => {
        service = new CalculatorService();
    });


    // Prueba individual y describe el comportamiento
    test("debe sumar dos numeros", () => {
        const resultado = service.suma(2, 3);//realiza la funcion con los 2 paramentros que le mandamos

        expect(resultado).toBe(5);// el resultado esperado de la suma debe ser 5
    });


    test("debe restar dos numeros", () => {
        const resultado = service.resta(10, 4);//realiza la funcion con los 2 paramentros que le mandamos

        expect(resultado).toBe(6);// el resultado esperado de la resta
    });


    test("debe dividir dos numeros", () => {
        const resultado = service.division(20, 5);//realiza la funcion con los 2 paramentros que le mandamos

        expect(resultado).toBe(4);// el resultado esperado de la division
    });


    test("debe lanzar error si divide entre cero", () => {
        expect(() => {
            service.division(10, 0);//realiza la funcion con los 2 paramentros que le mandamos
        }).toThrow("No se puede dividir entre cero");// Espera que la funcion lance un error
    });
});