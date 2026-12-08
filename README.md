# VisãoAtiva

Protótipo local de apoio à decisão para pequenos negócios, com foco em sugestões
explicáveis baseadas em produtos, vendas e despesas.

Documentação técnica: [Wiki do projeto](https://github.com/Yurijpereira/sistema-apoio-decisao-pequenos-negocios/wiki).

> O texto original abaixo registra a proposta inicial e foi preservado como
> histórico. Funcionalidades e resultados pretendidos ali não constituem uma
> declaração de entrega; as seções seguintes descrevem a implementação atual.

## Demonstração do sistema

[Assista à demonstração do VisãoAtiva](https://youtu.be/ZLrATAt-Qh0) para conhecer
o fluxo de registro de produtos, vendas e despesas e consultar as sugestões do sistema.

<details>
<summary>Proposta original do projeto (histórico)</summary>

# Sistema Web de Apoio à Decisão para Pequenos Negócios

Projeto de portfólio desenvolvido para o curso de Engenharia de Software da Católica de Santa Catarina.

## Sobre o projeto

Este projeto propõe o desenvolvimento de um sistema web de apoio à decisão para pequenos negócios do setor varejista, com foco em padarias.

A proposta busca auxiliar empreendedores que registram vendas, despesas e dados operacionais, mas possuem dificuldade para transformar essas informações em decisões práticas para melhorar o desempenho do negócio.

## Problema

Muitos pequenos negócios possuem dados sobre faturamento, fluxo de caixa, despesas, produtos vendidos e margem de lucro, porém utilizam essas informações apenas para consulta ou controle básico.

Com isso, oportunidades de melhoria podem passar despercebidas, como gastos excessivos, produtos pouco lucrativos, períodos de baixa performance e desperdícios operacionais.

## Proposta de solução

O sistema web pretende reunir dados financeiros e operacionais do negócio, analisá-los e gerar insights e sugestões úteis para o proprietário.

Entre as funcionalidades previstas estão:

- cadastro e organização de dados financeiros;
- controle de vendas, despesas e fluxo de caixa;
- análise de margem de lucro por produto;
- identificação de produtos mais e menos lucrativos;
- alertas sobre gastos excessivos;
- análise de períodos de baixa performance;
- identificação de sazonalidade;
- geração de sugestões para melhorar resultados.

## Inovação

O diferencial da proposta está em não apenas registrar e exibir dados, mas interpretar essas informações e transformá-las em recomendações acionáveis.

Enquanto muitas ferramentas focam em controle financeiro e relatórios, este projeto busca oferecer apoio ativo à tomada de decisão, com sugestões contextualizadas para pequenos negócios.

## Tecnologias previstas

- Front-end web;
- Back-end para regras de negócio e APIs;
- Banco de dados relacional;
- Dashboards e relatórios;
- Mecanismos de análise baseados em indicadores e regras de negócio.

## Resultados esperados

Espera-se entregar uma aplicação web funcional capaz de apoiar pequenos empreendedores na análise de seus dados financeiros e operacionais.

O sistema deve contribuir para decisões mais conscientes, melhoria da margem de lucro, redução de desperdícios e melhor acompanhamento do desempenho do negócio.

## Autor

Yuri Jovêncio Pereira  
Engenharia de Software  
Católica de Santa Catarina

</details>

## Implementação atual

[Requisitos funcionais](#requisitos-funcionais) · [User stories](#user-stories) ·
[Diagrama de arquitetura](#diagrama-de-arquitetura) · [Testes e qualidade](#testes-e-qualidade)


**Sistema Web de Apoio à Decisão para Pequenos Negócios com Geração de Sugestões
para Potencialização de Resultados**, projeto de Portfólio/PAC de Yuri Jovêncio
Pereira, Engenharia de Software da Católica de Santa Catarina.

O VisãoAtiva reúne registros de produtos, vendas e despesas e os transforma em
sugestões contextualizadas, com motivo, evidências numéricas, ação sugerida e
limitações. O foco é apoiar a interpretação dos dados, especialmente em pequenos
negócios como padarias. A decisão permanece com o usuário.

O protótipo utiliza um motor próprio de regras determinísticas: os mesmos dados
e a mesma data de referência produzem os mesmos resultados. Não utiliza modelos
externos de IA, treinamento de modelos ou previsões para decidir recomendações.
A execução é local, com persistência real em PostgreSQL e dados fictícios na
demonstração. Melhorias financeiras ou utilidade em uso real não foram comprovadas.

### Funcionalidades

- **Início (`/`):** apresentação do sistema e orientação de uso.
- **Produtos (`/produtos`):** cadastro, busca, edição, desativação e reativação.
- **Vendas e despesas (`/registros`):** registro, consulta por período e correção
  de operações; despesas também podem ser removidas com confirmação.
- **Visão geral (`/sugestoes`):** sugestões explicadas, situação das análises,
  indicadores do período e comparação entre consultas da mesma semana.
- Interface responsiva, modais, máscaras monetárias, feedback de carregamento,
  mensagens de erro e estados vazios.

Cada venda guarda nome, preço e custo unitário históricos. Editar o cadastro do
produto não recalcula vendas antigas; uma correção explícita da própria venda
pode alterar os valores daquela operação. Dinheiro é registrado em centavos
inteiros, com validação de limites; a interface apresenta valores em reais.

### Requisitos funcionais

Os requisitos abaixo descrevem comportamentos implementados no protótipo local.

| Funcionalidade | Comportamento esperado |
| --- | --- |
| Produtos | Cadastrar, buscar, editar, desativar e reativar produtos com nome, preço e custo unitário válidos. |
| Vendas | Registrar, listar por período e corrigir vendas com produto, quantidade, data, preço e custo históricos. Alterar o cadastro não recalcula operações anteriores. |
| Despesas | Registrar, listar por período, corrigir e remover despesas com categoria, data e valor. |
| Indicadores | Calcular receita, custo estimado das vendas, despesas, quantidade e margem bruta estimada a partir dos registros do período. |
| Sugestões | Executar as quatro regras próprias sobre cadastro e registros históricos, com os critérios descritos abaixo. |
| Explicação e qualidade dos dados | Apresentar motivo, evidências, ação e limitações; diferenciar falta de dados, confirmação pendente e critérios não atingidos. |
| Comparação | Comparar receitas de semanas consecutivas e permitir visualizar Antes/Agora entre consultas confirmadas dos mesmos períodos. |

### User stories

Ator: responsável pelo pequeno negócio usando o ambiente local. São histórias do
produto e critérios verificáveis; não representam entrevistas ou aceite de usuários reais.

| ID | História de usuário | Critério de aceite funcional |
| --- | --- | --- |
| US01 | Como responsável, quero gerenciar produtos para manter seus preços e custos atualizados. | Consigo cadastrar, consultar, editar e desativar; o histórico das vendas permanece preservado. |
| US02 | Como responsável, quero registrar e corrigir vendas para analisar as operações realizadas. | A venda guarda os valores da operação, aparece no período correto e sua correção é refletida em uma nova análise. |
| US03 | Como responsável, quero registrar e corrigir despesas para conhecer seu peso na receita. | Os lançamentos aparecem por período e seus valores alimentam o indicador e a regra de despesas. |
| US04 | Como responsável, quero receber sugestões explicadas para avaliar possíveis ações. | Cada alerta apresenta os dados utilizados, o critério, a ação e as limitações; a análise informa quando não há base suficiente. |
| US05 | Como responsável, quero consultar as análises com clareza no computador ou celular. | A interface apresenta estados de carregamento, erro e ausência de resultados, com formulários e cartões responsivos. |
| US06 | Como responsável, quero conferir o que mudou após corrigir registros. | Duas consultas confirmadas do mesmo contexto apresentam valores Antes/Agora e mudanças de sugestões, enquanto a referência temporária for válida. |

Três fluxos completos podem ser demonstrados: **gerenciar produtos**, **registrar
e corrigir operações** e **consultar/revisar sugestões**, incluindo retorno aos
registros e atualização da análise. O roteiro de demonstração abaixo percorre
esses fluxos com dados fictícios.

### Como as sugestões funcionam

O backend valida a consulta, agrega os registros do PostgreSQL por meio do Prisma
e entrega os dados ao motor em `server/decision/`. As leituras do relatório usam
uma transação `RepeatableRead`, mantendo uma visão consistente dos dados. A
interface apresenta o relatório recebido; não decide os gatilhos das sugestões.

| Regra | Critério e dados utilizados |
| --- | --- |
| **Preço igual ou abaixo do custo (`BELOW_COST`)** | Produto ativo cujo preço atual é menor ou igual ao custo unitário cadastrado. É um aviso do cadastro, independente de vendas, período e confirmação. |
| **Margem bruta estimada baixa (`LOW_MARGIN`)** | Margem histórica ponderada do produto abaixo de **25%**, com receita positiva e pelo menos **3 registros de venda desse produto** na semana. |
| **Peso das despesas na receita (`EXPENSE_PRESSURE`)** | Despesas registradas iguais ou superiores a **60%** da receita positiva da semana, com venda e categoria de despesa registradas. Mostra a categoria com maior soma de despesas. |
| **Queda de receita (`SALES_DROP`)** | Queda de pelo menos **20%** entre duas semanas consecutivas, com pelo menos **3 registros de venda em cada semana** e receita anterior de pelo menos **R$ 100**. |

Todos os limiares e mínimos são **experimentais**, sem calibração setorial ou
validação com usuários reais. R$ 100 é um critério do protótipo para evitar
comparações com receita anterior muito pequena, não uma exigência matemática
nem uma meta de vendas. Registros de venda não equivalem a unidades vendidas.

Os principais cálculos são:

- Receita: soma de `quantidade × preço unitário histórico` das vendas.
- Custo estimado das vendas: soma de `quantidade × custo unitário histórico`.
- Margem bruta estimada: `(receita − custo estimado das vendas) ÷ receita × 100`.
- Despesas/receita: `despesas registradas ÷ receita × 100`.
- Variação de receita: `(receita atual − receita anterior) ÷ receita anterior × 100`.

Divisões sem base válida ficam indisponíveis. O motor compara os gatilhos usando
inteiros `BigInt`; o arredondamento dos percentuais exibidos não altera a decisão.
A análise limita-se a 100 produtos vendidos na semana e 100 avisos de cadastro;
excesso ou totais fora do limite seguro são rejeitados, sem relatório truncado.

### Períodos, confirmação e comparação

O filtro define o **último dia de sete dias consecutivos**, comparados aos sete
imediatamente anteriores. Por exemplo, selecionar **14/10/2026** analisa
**08 a 14/10/2026** e compara com **01 a 07/10/2026**, com datas inclusivas.
Sem data informada, o padrão é ontem, conforme o dia do servidor em São Paulo.

As três regras históricas exigem período encerrado e confirmação de que os
registros dos dois períodos foram conferidos e são completos e comparáveis.
A confirmação começa desmarcada, vale para a consulta e não comprova completude.
Sem ela, ou em período aberto, podem aparecer somente avisos do cadastro atual.
Os totais registrados continuam visíveis. A tela diferencia dados insuficientes,
critérios não atingidos e outras situações; ausência de alerta não comprova
saúde financeira.

Há duas comparações distintas:

- **Entre semanas:** o motor compara a semana selecionada com a anterior para
  identificar queda de receita.
- **Entre consultas:** o painel **O que mudou desde a última consulta** mostra
  valores Antes/Agora e sugestões novas, ausentes ou alteradas depois de uma
  nova consulta confirmada dos mesmos períodos e mesma data de referência.

O antes/depois guarda uma referência temporária no `sessionStorage` da aba,
válida por até duas horas, sem histórico de consultas no backend. A primeira
consulta confirmada estabelece a referência. Trocar a data descarta a referência;
voltar dos registros exige nova confirmação. Os atalhos dos cartões e **Voltar
à análise** preservam o período. Fechar a aba, expirar ou descartar a referência
não desfaz os registros gravados no PostgreSQL.

### Limites do protótipo

O sistema calcula **margem bruta estimada**, não lucro líquido. Custos unitários
e despesas podem incluir os mesmos gastos; não são subtraídos conjuntamente para
concluir lucro ou prejuízo. Não calcula fluxo de caixa, sazonalidade, desperdício,
previsões ou causa de queda de receita, nem classifica negócios como saudáveis.
Esses itens aparecem na proposta original como expectativas, não como entregas
desta implementação. Corrigir dados fictícios demonstra o recálculo, não economia
real, aumento de lucro ou efeito causal de uma recomendação.

Não há login, configuração de conta ou controle de identidade nesta versão.
Páginas e APIs exigem acesso direto local habilitado. Qualquer pessoa com acesso
a esse ambiente pode utilizar o sistema; a restrição local não equivale a uma
autenticação para uso público. Não exponha a aplicação por proxy ou túnel público.

### Arquitetura do projeto

Uma aplicação Nuxt 4 com Vue 3 e TypeScript, backend Nitro/H3, PostgreSQL 17 e
Prisma 7. CSS e componentes próprios, com Docker Compose para o banco local.

#### Diagrama de arquitetura

A arquitetura é uma **aplicação única organizada em camadas**. A interface Vue
executa no navegador e chama as APIs Nitro do mesmo projeto Nuxt. O PostgreSQL é
o banco separado, executado localmente pelo Docker Compose.

![Arquitetura do VisãoAtiva: Interface Vue, API Nitro e Serviços; os serviços acessam o PostgreSQL pelo Prisma ORM e chamam o Motor de Sugestões.](.github/assets/architecture.png)

#### Fluxo por método e operação

Na tabela, **Banco** representa o PostgreSQL, acessado pelo Prisma ORM.

| Método e operação | Fluxo |
| --- | --- |
| GET — consulta de registros | Interface → API → Serviço → Banco |
| POST — cadastro | Interface → API → Serviço → Banco |
| PUT — atualização | Interface → API → Serviço → Banco |
| GET — sugestões | Interface → API → Serviço → Banco → Serviço → Motor |

Após o processamento, as respostas retornam à interface através do serviço e da
API. Nas sugestões, o retorno é **Motor → Serviço → API → Interface**.

No fluxo de sugestões, o serviço consulta o banco pelo Prisma, prepara os dados
e chama o motor. O motor recebe valores e datas explícitos, sem acessar banco,
interface ou serviços externos. O relatório retorna pela API e a página distribui
as sugestões aos cartões. Nos cadastros, os serviços validam as condições da
operação e persistem os dados; não precisam executar todas as regras de sugestões.

A comparação Antes/Agora é feita no frontend a partir dos relatórios recebidos.
Sua referência fica no `sessionStorage` da aba, separada dos registros persistidos
no PostgreSQL. Não existe outro backend ou serviço de comparação.

#### Responsabilidades por camada

| Caminho | Responsabilidade |
| --- | --- |
| [`app/pages/`](app/pages/) | Páginas e coordenação das consultas na interface |
| [`app/components/`](app/components/) | Formulários, modais e apresentação das análises |
| [`server/api/`](server/api/) | Endpoints e verificação de acesso |
| [`server/validation/`](server/validation/) | Validação dos dados recebidos |
| [`server/services/`](server/services/) | Consulta, agregação e gravação dos registros |
| [`server/decision/`](server/decision/) | Indicadores, regras e situação das análises |
| [`shared/`](shared/) | Contratos e utilitários compartilhados |
| [`prisma/`](prisma/) | Modelos e migrações PostgreSQL |
| [`tests/`](tests/) e [`scripts/`](scripts/) | Testes e verificações operacionais |

#### Separação por funcionalidade

As pastas separam responsabilidades técnicas; cada funcionalidade percorre as
camadas abaixo. Vendas e despesas compartilham a página e o serviço de operações.

| Funcionalidade | Interface | API e serviço | Dados ou regra principal |
| --- | --- | --- | --- |
| Produtos | `app/pages/produtos.vue`, `ProductForm.vue` | `server/api/products/` → `server/services/products.ts` | Modelo `Product`, cadastro e estado ativo |
| Vendas | `app/pages/registros.vue`, `SaleForm.vue` | `server/api/sales/` → `server/services/operations.ts` | Modelo `Sale`, quantidades e snapshots históricos |
| Despesas | `app/pages/registros.vue`, `ExpenseForm.vue` | `server/api/expenses/` → `server/services/operations.ts` | Modelo `Expense`, categoria, data e valor |
| Sugestões | `app/pages/sugestoes.vue`, `SuggestionCard.vue`, `AnalysisStatus.vue` | `server/api/suggestions.get.ts` → `server/services/suggestions.ts` | Agregados de `Product`, `Sale` e `Expense` → regras em `server/decision/` |
| Comparação Antes/Agora | `AnalysisComparison.vue`, `app/utils/analysis-comparison.ts` | Usa os relatórios da API de sugestões | Referência temporária na aba; não grava consultas no banco |

Os componentes citados sem pasta ficam em `app/components/`. Contratos TypeScript
em `shared/types/` conectam as camadas; datas e dinheiro usam utilitários
compartilhados. Proteção local e tratamento de erros ficam em `server/utils/`,
`server/middleware/` e `server/error-handler.ts`; os modelos e as alterações de
estrutura do banco ficam em `prisma/schema.prisma` e `prisma/migrations/`.

**Exemplo de ponta a ponta:** ao atualizar a análise, `sugestoes.vue` consulta
`/api/suggestions`. O endpoint verifica acesso/data/confirmação e chama o serviço
`suggestions.ts`. Ele reúne os registros do PostgreSQL, chama `analyzeSuggestions`
em `server/decision/suggestions.ts` e devolve o relatório. A página apresenta cada
item com `SuggestionCard.vue`. Alterar uma regra não exige colocar lógica de
recomendação no componente ou mudar a estrutura do banco.

### Execução local

Requisitos: Node **24.15+ da linha 24 ou 26+**, npm **12.2.x**, Docker com Compose
V2 e portas locais **5433** (PostgreSQL) e **3000** (aplicação) disponíveis.
Execute os comandos na raiz do repositório.

Se `.env` ainda não existir, copie o modelo sem sobrescrever configuração existente:

```bash
test -f .env || cp .env.example .env
```

Edite o arquivo: substitua os dois marcadores de senha pela mesma senha aleatória
hexadecimal e configure `LOCAL_PRODUCTS_ENABLED=true` apenas no ambiente local.
O exemplo usa PostgreSQL em `127.0.0.1:5433`. Preserve `.env` fora do Git; não use
dados empresariais reais na demonstração.

```bash
npm ci
docker compose up -d --wait db
npm run db:validate
npm run db:generate
npm run db:migrate:deploy
npm run db:status
npm run build
npm run preview -- --port 3000
```

Acesse `http://127.0.0.1:3000/`. O banco principal não recebe dados fictícios
automaticamente: registre operações pela interface ou use a demonstração isolada
abaixo. A conexão e as gravações utilizam PostgreSQL real.

Use **build/preview** para os fluxos completos: o proxy interno de `npm run dev`
é rejeitado pelo guard local atual. Erro 403 requer conferir a habilitação local
e o acesso direto; erro 503 requer conferir o PostgreSQL, a configuração da
conexão e as migrações. Não desabilite as proteções para contornar essas falhas.

As migrações históricas são mantidas para compatibilidade; tabelas administrativas
legadas não são usadas pelo runtime. Dados persistem no volume do PostgreSQL.
Para encerrar, use Ctrl+C no preview e `docker compose stop db` quando terminar
as demais tarefas que utilizam o banco.

### Demonstração com dados fictícios

Com PostgreSQL iniciado e o build pronto, execute:

```bash
npm run demo
```

Abra o endereço informado no terminal (porta padrão **3001**, que precisa estar
livre). A data final é **ontem em São Paulo**, recalculada a cada execução; o
cenário principal usa os 14 dias encerrados mais recentes. O comando cria um
schema temporário no PostgreSQL e aplica as migrações,
separando os dados fictícios dos registros principais. Não é necessário executar
`db:seed` no banco principal para usar essa demonstração.

Mantenha a mesma aba e a data final indicada no terminal. Confira os registros, marque
a confirmação e clique em **Atualizar análise**. Depois de cada correção, use
os atalhos para voltar à mesma análise, confira, confirme e atualize novamente.

1. **Quatro sugestões:** margem bruta estimada de **20%**, despesas/receita de
   **65%** e variação de receita de **−25%**, além do aviso independente do
   cadastro (preço R$ 5 e custo R$ 6).
2. Corrija a despesa fictícia de **R$ 487,50 para R$ 300**. A relação passa de
   **65% para 40%** e restam **três sugestões**.
3. Corrija uma venda fictícia de **25 unidades**, alterando o preço unitário de
   **R$ 10 para R$ 20**. A receita passa a **R$ 1.000**, a margem a **40%**,
   despesas/receita a **30%** e variação de receita a **0%**. Resta **um aviso**.
4. Altere o cadastro do produto para preço de **R$ 10** e custo de **R$ 8**.
   O aviso do cadastro deixa de aparecer e restam **zero sugestões**, preservando
   os valores das vendas.

A carga inclui **27 produtos, 31 vendas e 26 despesas fictícios**. O catálogo
varia pães, bolos, salgados e bebidas, com preços e custos distintos. Há produtos
ativos/inativo, itens para busca e mais de uma página de produtos, vendas e
despesas (amplie o filtro para abranger os cenários). Os formulários permitem
cadastrar, corrigir, desativar/reativar produtos e remover despesas; dados antigos
do banco principal não são sobrescritos.

O terminal também informa os links de outros cenários:

| Cenário | Resultado histórico esperado após confirmação |
| --- | --- |
| Semana principal mais recente | Quatro sugestões iniciais e roteiro 4→3→1→0 |
| Critérios não atingidos | Nenhum dos três critérios históricos gera alerta |
| Margem parcial | Um produto tem base suficiente e outro apenas uma venda |
| Receita anterior pequena | Receita anterior de R$ 30; comparação de queda fica indisponível |
| Receita zero | Vendas registradas a preço zero; percentuais sem base ficam indisponíveis |
| Semana sem registros | Dados insuficientes; não representa negócio saudável |
| Período aberto | As regras históricas aguardam encerramento do período |

O aviso do cadastro atual é independente desses períodos e pode continuar aparecendo
até você corrigir o produto no roteiro. Para apresentar confirmação pendente,
desmarque a confirmação e atualize. Os cenários auxiliares ocupam semanas anteriores
sem misturar valores com o período principal.

Se outra aplicação já estiver usando a porta padrão, escolha outra porta local:

```bash
npm run demo -- --port 3002
```

O terminal apresenta o mesmo roteiro. Encerre com **Ctrl+C** para limpar o schema
temporário. Uma nova execução inicia o cenário original em outro schema.
Encerrar abruptamente pode impedir a limpeza; não remova schemas ou volumes
preexistentes indiscriminadamente. Ausência de sugestão não comprova lucro.

### Testes e qualidade

| Tipo de teste | Escopo e exemplo | Onde encontrar |
| --- | --- | --- |
| Unitários | Indicadores, regras, datas, condições mínimas e fronteiras; por exemplo, margem de 24,99% gera alerta e 25% não. | `tests/server/metrics.test.ts`, `tests/server/suggestions.test.ts` |
| Componentes | Renderização e interação de formulários, cartões, confirmação e comparativo Antes/Agora, com respostas de API controladas nos testes das páginas. | `tests/components/` |
| Integração com PostgreSQL | APIs Nitro, persistência, histórico, sugestões, restrições locais e ciclo da demonstração, usando banco real em schemas temporários. | `scripts/check-products.ts`, `scripts/check-operations.ts`, `scripts/check-suggestions.ts` e demais scripts `check-*` |

`npm test` executa as suítes de servidor e componentes; `npm run test:coverage`
executa essas suítes com cobertura. `npm run test:integration` executa separadamente
as integrações que exigem PostgreSQL e build. Não há suíte de navegador automatizada
incluída nesses comandos; teste de componente não equivale a teste em dispositivo real.


```bash
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

Vitest verifica regras/servidor e componentes separadamente. As metas mínimas por
métrica (linhas, funções, branches e statements) são **75% no backend e 25% no
frontend**. Cobertura mede execução do código nos testes, não adequação dos
limiares ao negócio ou utilidade comprovada das sugestões.

#### Resultados dos testes

Resultado local de **05/12/2026**: **177 testes aprovados**, em 28 arquivos
(102 testes de servidor e 75 de componentes), sem falhas ou testes ignorados.
Os dados foram extraídos dos relatórios JSON do Vitest e da cobertura V8.

![Resultados dos testes: 177 aprovados; cobertura de linhas de 97% no backend e 92,95% no frontend.](.github/assets/test-results.png)

| Métrica de cobertura | Backend — meta 75% | Frontend — meta 25% |
| --- | --- | --- |
| Linhas | 97,00% | 92,95% |
| Statements | 97,10% | 93,02% |
| Funções | 99,13% | 89,58% |
| Branches | 93,76% | 92,58% |

O gráfico registra essa execução local de testes unitários e de componentes;
não inclui as integrações com PostgreSQL nem o audit de dependências e não
representa aprovação integral do pipeline. Para obter resultados atuais,
execute `npm run test:coverage`.

Com o build pronto e PostgreSQL local disponível:

```bash
npm run test:integration
```

O teste do ciclo da demo utiliza a porta **3116**; mantenha-a livre. A demonstração
na porta 3001 pode continuar aberta. As integrações utilizam schemas temporários isolados e
exercitam produtos, operações, sugestões, acesso local, observabilidade e demo.
Não são testes de validação com usuários reais.

### Pipeline e segurança

O GitHub Actions executa os jobs de qualidade e segurança. O audit possui
pendências conhecidas em dependências transitivas e pode bloquear o job de
segurança; aprovação dos testes não significa aprovação integral de segurança.
Para consultar os alertas atuais:

```bash
npm run security:audit
```

A análise estática usa Semgrep no pipeline. Não há deploy automático configurado.
O ambiente de apresentação desta versão é local. Use `npm run format` e
`npm run lint:fix` para correções automáticas de estilo.

### Observabilidade local

`GET /api/health` verifica a disponibilidade do banco e mantém a restrição local;
retorna `status: ok` quando disponível e HTTP 503 em indisponibilidade. As requisições
observadas geram logs JSON com identificador, recurso, método, status e duração,
sem registrar corpo, credenciais ou detalhes SQL.

`npm run monitor:health` executa a verificação local de saúde. A integração
`scripts/check-observability.ts` verifica health, logs e monitoramento. Também
existem scripts de backup/recuperação; esses recursos locais não representam
monitoramento ou backup externo permanente configurado.
