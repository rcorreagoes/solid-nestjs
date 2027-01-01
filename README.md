# SOLID na prática com NestJS

API em NestJS que resolve equações de primeiro e segundo grau. O projeto é pequeno de propósito: serve para enxergar cada princípio SOLID em código real. É a versão em NestJS do [solid-dotnet](https://github.com/rcorreagoes/solid-dotnet).

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 22 ou mais recente.

```bash
npm install
npm run start:dev
```

Depois, teste a API pelo navegador, no Swagger (http://localhost:3000/swagger) ou no Scalar (http://localhost:3000/scalar/v1). Se preferir o editor, use as requisições prontas em [solid.http](solid.http).

Para usar outra porta, defina a variável `PORT`. Com `NODE_ENV=production`, a documentação não é publicada.

## Testes

```bash
npm test           # unitários
npm run test:e2e   # rotas HTTP
```

## Endpoints

| Rota | Resolve | Exemplo | Resposta |
| --- | --- | --- | --- |
| `GET /api/equation/firstdegree` | ax + b = 0 | `?a=2&b=-8` | `4` |
| `GET /api/equation/seconddegree` | ax² + bx + c = 0 | `?a=1&b=-5&c=6` | `Value x1: 3, Value x2: 2` |

- Com `a = 0`, a API responde `400 Bad Request`.
- Com delta zero, devolve uma única raiz.
- Com delta negativo, informa que a equação não tem raízes reais.
- Um coeficiente ausente vale 0. Um texto que não é número resulta em `400 Bad Request`.

## Onde está cada princípio

| Princípio | Onde ver | O que observar |
| --- | --- | --- |
| **S**: Responsabilidade Única | [EquationController](src/equation/equation.controller.ts), [CalculatorService](src/equation/calculator.service.ts) e [InvalidCoefficientFilter](src/equation/filters/invalid-coefficient.filter.ts) | O controller cuida do HTTP, o service, da matemática, e o filter transforma o erro em resposta 400. |
| **O**: Aberto/Fechado | [EquationModule](src/equation/equation.module.ts) | Uma nova implementação de `ICalculator` entra trocando só o `useClass`. |
| **L**: Substituição de Liskov | [EquationController](src/equation/equation.controller.ts) e [seu teste](src/equation/equation.controller.spec.ts) | O controller aceita nenhuma, uma ou duas raízes. No teste, outra implementação de `ICalculator` entra no lugar da real. |
| **I**: Segregação de Interfaces | [ICalculator](src/equation/interfaces/calculator.interface.ts) | A interface expõe só o que o controller usa. O cálculo do delta é privado. |
| **D**: Inversão de Dependência | [EquationController](src/equation/equation.controller.ts) e [EquationModule](src/equation/equation.module.ts) | O controller depende de `ICalculator`, e o módulo define qual classe entregar. |

### Por que existe o token `CALCULATOR`?

Em C#, `AddScoped<ICalculator, Calculator>()` basta, porque a interface existe em tempo de execução. Em TypeScript, ela desaparece na compilação. Por isso o Nest precisa de um identificador que continue existindo:

```ts
// equation.module.ts
providers: [{ provide: CALCULATOR, useClass: CalculatorService }]

// equation.controller.ts
constructor(@Inject(CALCULATOR) private readonly calculator: ICalculator) {}
```

## Estrutura

```text
src/
  main.ts               Inicialização e documentação da API
  app.module.ts         Módulo raiz
  common/utils/         Função squared()
  equation/             Módulo da funcionalidade
    equation.module.ts
    equation.controller.ts
    calculator.service.ts
    interfaces/         Contrato (ICalculator) e token
    errors/             Erro de coeficiente inválido
    filters/            Converte o erro em resposta 400
test/                   Testes das rotas
```
