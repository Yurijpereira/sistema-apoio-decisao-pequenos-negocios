import { parseArgs } from 'node:util'
import { seedPresentation } from './presentation-data.ts'
import { getPrisma } from '../server/utils/prisma.ts'
import { localTestServer } from './local-test-server.ts'

async function main(): Promise<void> {
  const { values } = parseArgs({ options: { port: { type: 'string', default: '3001' } } })
  const port = Number(values.port)
  if (!/^\d{4,5}$/.test(values.port) || !Number.isInteger(port) || port < 1024 || port > 65535) {
    throw new Error('Porta local inválida.')
  }
  const server = localTestServer(port)
  let finish: () => void = () => {}
  const stopped = new Promise<void>((resolve) => {
    finish = resolve
  })
  process.once('SIGINT', finish)
  process.once('SIGTERM', finish)
  try {
    await server.start()
    const plan = await seedPresentation(getPrisma(), new Date())
    console.log(
      'Demonstração local com dados exclusivamente fictícios, em um schema temporário separado.',
    )
    console.log(`${server.base}/sugestoes?to=${plan.to}`)
    console.log('Roteiro de demonstração: simulação de correções de lançamentos fictícios.')
    console.log(
      `1. Confira e confirme as semanas de ${plan.previous.from} a ${plan.previous.to} e ${plan.current.from} a ${plan.current.to}: margem bruta estimada 20%, despesas/receita 65%, variação de receita −25%. São quatro sugestões, incluindo o aviso independente do cadastro.`,
    )
    console.log(
      '2. Pelo cartão de despesas, corrija a despesa fictícia de R$ 487,50 para R$ 300,00. Volte, confira e confirme novamente: despesas/receita 65% → 40%; somente o aviso de despesas deixa de aparecer.',
    )
    console.log(
      '3. Pelo cartão de margem, corrija uma venda fictícia de 25 unidades de R$ 10,00 para R$ 20,00 por unidade. Volte e consulte: receita R$ 1.000,00, margem bruta estimada 40%, despesas/receita 30%; saem os avisos de margem e queda.',
    )
    console.log(
      '4. Em Produtos, corrija o cadastro fictício para preço R$ 10,00 e custo R$ 8,00. Volte à análise: sai o aviso do cadastro, sem alterar os valores históricos das vendas.',
    )
    console.log(
      'O comparativo usa as consultas da mesma semana nesta aba. Ausência de sugestão não comprova saúde financeira; a simulação não demonstra resultado real do negócio.',
    )
    console.log('Outros cenários: escolha a data, confira os registros, confirme e atualize.')
    for (const scenario of plan.scenarios.slice(1)) {
      console.log(`${scenario.label}: ${server.base}/sugestoes?to=${scenario.to}`)
    }
    console.log(
      'Produtos: busca, duas páginas, produto inativo para reativar e formulários para cadastrar/editar/desativar. Vendas/despesas: amplie o filtro para percorrer os cenários, paginação, correção e remoção de despesas. Todos os dados são fictícios. O aviso de cadastro independe da semana; ajuste-o no roteiro para obter zero avisos.',
    )
    console.log(
      'Ctrl+C encerra o servidor e remove somente o schema temporário desta demonstração.',
    )
    await stopped
  } finally {
    process.off('SIGINT', finish)
    process.off('SIGTERM', finish)
    await server.cleanup()
  }
}

main().catch(() => {
  console.error(
    'Não foi possível executar a demonstração. Confira o PostgreSQL local, o build e a porta local informada (padrão 3001).',
  )
  process.exitCode = 1
})
