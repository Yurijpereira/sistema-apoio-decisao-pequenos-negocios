import type { PrismaClient } from '../generated/prisma/client.ts'
import { comparisonPeriods } from '../server/decision/suggestions.ts'

export const DEMO_PRODUCT_ID = 'de000000-0000-4000-8000-000000000001'
export const DEMO_EXPENSE_ID = 'de000000-0000-4000-8000-000000000002'
export const DEMO_SALE_IDS = Array.from(
  { length: 6 },
  (_, index) => `de000000-0000-4000-8000-${String(index + 10).padStart(12, '0')}`,
)
/** Sem update/upsert: repetir nunca sobrescreve operações ou correções existentes. */
export async function seedDemo(
  db: PrismaClient,
  to = '2026-10-14',
): Promise<'created' | 'preserved'> {
  const periods = comparisonPeriods(to)
  return db.$transaction(
    async (tx) => {
      const products = await tx.product.count({ where: { id: DEMO_PRODUCT_ID } })
      const sales = await tx.sale.count({ where: { id: { in: DEMO_SALE_IDS } } })
      const expenses = await tx.expense.count({ where: { id: DEMO_EXPENSE_ID } })
      if (products === 1 && sales === 6 && expenses === 1) {
        return 'preserved'
      }
      if (products + sales + expenses > 0) {
        throw new Error(
          'IDs da DEMO parcialmente ocupados. Nada foi alterado; confira os registros antes de preparar outra demonstração.',
        )
      }
      const period = {
        gte: new Date(`${periods.previous.from}T00:00:00Z`),
        lte: new Date(`${to}T00:00:00Z`),
      }
      if (
        (await tx.sale.count({ where: { date: period } })) > 0 ||
        (await tx.expense.count({ where: { date: period } })) > 0
      ) {
        throw new Error(
          'O período da DEMO já contém registros. Use um banco local exclusivo de demonstração; nada foi alterado.',
        )
      }
      const name = 'Pão integral'
      await tx.product.create({
        data: { id: DEMO_PRODUCT_ID, name, salePriceCents: 500, unitCostCents: 600 },
      })
      await tx.sale.createMany({
        data: DEMO_SALE_IDS.map((id, index) => ({
          id,
          productId: DEMO_PRODUCT_ID,
          productNameSnapshot: name,
          date: new Date(`${index < 3 ? periods.previous.from : periods.current.from}T00:00:00Z`),
          quantity: [40, 30, 30, 25, 25, 25][index] ?? 25,
          unitPriceCents: 1000,
          unitCostCents: 800,
        })),
      })
      await tx.expense.create({
        data: {
          id: DEMO_EXPENSE_ID,
          date: new Date(`${to}T00:00:00Z`),
          category: 'Energia',
          amountCents: 48750,
          description: 'Dado exclusivamente fictício para demonstração acadêmica.',
        },
      })
      return 'created'
    },
    { isolationLevel: 'Serializable' },
  )
}
