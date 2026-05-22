export class CalculatorService {
    suma(a: number, b: number): number {
        return a + b;
    }

    resta(a: number, b: number): number {
        return a - b;
    }

    division(a: number, b: number): number {
        if (b === 0) {
            throw new Error("No se puede dividir entre cero");
        }

        return a / b;
    }
}