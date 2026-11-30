import type { PrismaClient } from '../generated/prisma/client.ts'
import { businessDate } from '../shared/utils/dates.ts'
import { comparisonPeriods } from '../server/decision/suggestions.ts'
import { seedDemo } from './demo-data.ts'

function shift(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10)
}

export function presentationPlan(now: Date) {
  const today = businessDate(now)
  const to = shift(today, -1)
  const scenarios = [
    { label: 'Quatro sugestões e percurso 4→3→1→0', to },
    { label: 'Critérios históricos não atingidos', to: shift(to, -14) },
    { label: 'Margem com análise parcial', to: shift(to, -28) },
    { label: 'Receita anterior abaixo de R$ 100', to: shift(to, -42) },
    { label: 'Vendas com receita zero', to: shift(to, -56) },
    { label: 'Semana sem registros', to: shift(to, -70) },
    { label: 'Período ainda aberto', to: today },
  ]
  return { today, to, ...comparisonPeriods(to), scenarios }
}

const productId = (index: number): string =>
  `de100000-0000-4000-8000-${String(index).padStart(12, '0')}`
const civilDate = (value: string): Date => new Date(`${value}T00:00:00Z`)

/** Produtos fictícios variados; IDs estáveis mantêm os cenários reproduzíveis. */
export function presentationProducts() {
  const scenarioProducts = [
    { name: 'Bolo caseiro', salePriceCents: 2000, unitCostCents: 1200 },
    { name: 'Biscoito', salePriceCents: 800, unitCostCents: 450 },
    { name: 'Croissant com poucas vendas', salePriceCents: 1000, unitCostCents: 600 },
    { name: 'Café', salePriceCents: 500, unitCostCents: 200 },
    { name: 'Brinde do dia', salePriceCents: 250, unitCostCents: 100 },
  ]
  const bakeryProducts = [
    { name: 'Pão francês', salePriceCents: 100, unitCostCents: 55 },
    { name: 'Pão de queijo', salePriceCents: 350, unitCostCents: 180 },
    { name: 'Pão de leite', salePriceCents: 180, unitCostCents: 100 },
    { name: 'Pão de forma', salePriceCents: 1200, unitCostCents: 700 },
    { name: 'Pão de centeio', salePriceCents: 1400, unitCostCents: 850 },
    { name: 'Baguete', salePriceCents: 800, unitCostCents: 450 },
    { name: 'Sonho', salePriceCents: 650, unitCostCents: 350 },
    { name: 'Rosca doce', salePriceCents: 1000, unitCostCents: 550 },
    { name: 'Bolo de cenoura', salePriceCents: 2200, unitCostCents: 1300 },
    { name: 'Bolo de chocolate', salePriceCents: 2600, unitCostCents: 1600 },
    { name: 'Fatia de torta', salePriceCents: 1200, unitCostCents: 750 },
    { name: 'Biscoito amanteigado', salePriceCents: 900, unitCostCents: 500 },
    { name: 'Esfiha', salePriceCents: 700, unitCostCents: 400 },
    { name: 'Coxinha', salePriceCents: 800, unitCostCents: 450 },
    { name: 'Empada', salePriceCents: 750, unitCostCents: 420 },
    { name: 'Sanduíche natural', salePriceCents: 1400, unitCostCents: 850 },
    { name: 'Misto quente', salePriceCents: 1200, unitCostCents: 700 },
    { name: 'Suco de laranja', salePriceCents: 800, unitCostCents: 350 },
    { name: 'Cappuccino', salePriceCents: 900, unitCostCents: 400 },
    { name: 'Chocolate quente', salePriceCents: 850, unitCostCents: 380 },
  ]
  return [
    ...scenarioProducts.map((product, index) => ({
      ...product,
      id: productId(index + 1),
      active: true,
    })),
    {
      id: productId(6),
      name: 'Quiche inativo',
      salePriceCents: 1500,
      unitCostCents: 900,
      active: false,
    },
    ...bakeryProducts.map((product, index) => ({
      ...product,
      id: productId(index + 10),
      active: true,
    })),
  ]
}

/** Carga exclusiva da demo isolada; recusa bases preenchidas e não reseta registros. */
export async function seedPresentation(db: PrismaClient, now: Date) {
  const plan = presentationPlan(now)
  if ((await db.product.count()) + (await db.sale.count()) + (await db.expense.count()) > 0) {
    throw new Error('A apresentação exige um schema vazio e isolado. Nada foi sobrescrito.')
  }
  await seedDemo(db, plan.to)
  await db.$transaction(async (tx) => {
    await tx.product.createMany({ data: presentationProducts() })
    for (const offset of [14, 28, 42, 56]) {
      const to = shift(plan.to, -offset)
      const periods = comparisonPeriods(to)
      const index = offset === 14 ? 1 : offset === 28 ? 2 : offset === 42 ? 4 : 5
      const price = offset === 42 ? 100 : offset === 56 ? 0 : 2000
      const cost = offset === 42 ? 60 : offset === 56 ? 0 : 1200
      const product = presentationProducts().find((item) => item.id === productId(index))
      if (!product) {
        throw new Error('Produto do cenário não encontrado.')
      }
      for (const period of [periods.previous, periods.current]) {
        await tx.sale.createMany({
          data: [0, 2, 6].map((day, saleIndex) => ({
            productId: productId(index),
            productNameSnapshot: product.name,
            date: civilDate(shift(period.from, day)),
            quantity: offset >= 42 ? 10 : saleIndex === 2 ? 30 : 10,
            unitPriceCents: price,
            unitCostCents: cost,
          })),
        })
      }
      await tx.expense.create({
        data: {
          date: civilDate(to),
          category: 'Serviços',
          amountCents: offset === 56 ? 0 : offset === 42 ? 1000 : 30000,
          description: 'Registro sintético para apresentação; não é dado de negócio real.',
        },
      })
      if (offset === 28) {
        await tx.sale.create({
          data: {
            productId: productId(3),
            productNameSnapshot: 'Croissant com poucas vendas',
            date: civilDate(to),
            quantity: 1,
            unitPriceCents: 1000,
            unitCostCents: 800,
          },
        })
      }
    }
    await tx.expense.createMany({
      data: Array.from({ length: 21 }, (_, index) => ({
        date: civilDate(shift(plan.to, -42)),
        category: `Sem cobrança ${String(index + 1).padStart(2, '0')}`,
        amountCents: 0,
        description: 'Valor zero proposital para testar listagem, edição e remoção.',
      })),
    })
  })
  return plan
}
