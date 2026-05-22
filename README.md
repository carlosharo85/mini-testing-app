# Mini Testing App

Mini proyecto educativo construido para aprender y practicar pruebas unitarias e integración en backend con Node.js, TypeScript y Jest.

Este proyecto fue desarrollado como laboratorio de aprendizaje para comprender desde cero conceptos fundamentales de testing profesional:

- Unit Testing
- Integration Testing
- Mocking
- Controllers
- Services
- Repositories
- HTTP Testing
- Coverage
- Error Handling
- Dependency Injection

---

## Objetivo

Aprender de manera práctica:

- Crear pruebas unitarias desde cero
- Implementar Jest con TypeScript
- Crear mocks con `jest.fn()`
- Entender `toBe`, `toEqual`, `toHaveBeenCalledWith`
- Trabajar con pruebas async
- Validar errores y excepciones
- Probar APIs con Supertest
- Simular objetos `req` y `res`
- Aplicar inyección de dependencias
- Medir cobertura de pruebas

---

## Tecnologías

- Node.js
- TypeScript
- Jest
- ts-jest
- Supertest
- Express
- pnpm

---

## Estructura del proyecto

```txt
src/
├── controllers/
│   └── user.controller.ts
│
├── services/
│   ├── calculator.service.ts
│   └── user.service.ts
│
├── repositories/
│   └── user.repository.ts
│
├── app.ts

tests/
├── calculator.spec.ts
├── user.service.spec.ts
├── user.controller.spec.ts
└── app.spec.ts
```

---

## Instalación

Clonar repositorio:

```bash
git clone <URL>
```

Entrar al proyecto:

```bash
cd mini-testing-app
```

Instalar dependencias:

```bash
pnpm install
```

---

## Ejecutar pruebas

Ejecutar pruebas:

```bash
pnpm test
```

Ejecutar coverage:

```bash
pnpm test:coverage
```

---

## Cobertura

Cobertura alcanzada:

```txt
Statements: 100%
Branches: 100%
Functions: 100%
Lines: 100%
```

---

## Rutas disponibles

### Obtener usuario

```http
GET /users/:id
```

Ejemplo:

```http
GET /users/1
```

Respuesta:

```json
{
    "id":1,
    "name":"Carlos"
}
```

Errores posibles:

```json
{
    "message":"Id invalido"
}
```

---

### Crear usuario

```http
POST /users
```

Body:

```json
{
    "name":"Carlos"
}
```

Respuesta:

```json
{
    "id":1,
    "name":"Carlos"
}
```

Errores:

```json
{
    "message":"Nombre requerido"
}
```

---

## Tipos de pruebas implementadas

### Unit Testing

Pruebas aisladas sobre:

- Services
- Controllers
- lógica de negocio
- validaciones

Ejemplos:

- suma
- resta
- división
- excepciones
- validación de IDs

---

### Integration Testing

Pruebas usando:

- Express
- Supertest

Se validó:

- rutas HTTP
- status codes
- responses
- integración entre capas

---

## Conceptos aprendidos

- describe()
- test()
- expect()
- beforeEach()
- jest.fn()
- mockResolvedValue()
- mockReturnThis()
- toBe()
- toEqual()
- toThrow()
- rejects
- toHaveBeenCalled()
- toHaveBeenCalledTimes()
- toHaveBeenCalledWith()

---

## Aprendizajes importantes

Durante el desarrollo se realizaron múltiples experimentos intencionales:

- romper pruebas
- cambiar status HTTP
- modificar respuestas
- alterar mensajes
- eliminar bind()
- experimentar con this

El objetivo fue entender cómo las pruebas protegen el sistema y detectar cambios inesperados.

---

## Próximos pasos

- Angular Testing
- Playwright (E2E)
- NestJS Testing
- pruebas de componentes
- pruebas end-to-end

---

Proyecto desarrollado con fines educativos y de aprendizaje continuo.