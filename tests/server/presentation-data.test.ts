import assert from 'node:assert/strict'
import { describe, it } from 'vitest'
import { presentationPlan } from '../../scripts/presentation-data.ts'

// Calendário real de São Paulo: a demo deve oferecer um período encerrado,
// mesmo quando o relógio UTC já está no dia seguinte.
describe('datas da apresentação', () => {
  it('usa ontem em São Paulo na virada do dia UTC e separa os dois períodos', () => {
    const plan = presentationPlan(new Date('2026-11-30T01:00:00Z'))
    assert.equal(plan.today, '2026-11-29')
    assert.equal(plan.to, '2026-11-28')
    assert.deepEqual(plan.current, { from: '2026-11-22', to: '2026-11-28' })
    assert.deepEqual(plan.previous, { from: '2026-11-15', to: '2026-11-21' })
    assert.equal(plan.scenarios.length, 7)
    assert.equal(plan.scenarios.at(-1)?.to, plan.today)
    assert.equal(new Set(plan.scenarios.map((item) => item.to)).size, 7)
  })
  it('acompanha mudança de mês/ano e anos bissextos sem datas futuras na base', () => {
    assert.equal(presentationPlan(new Date('2027-01-01T15:00:00Z')).to, '2026-12-31')
    assert.equal(presentationPlan(new Date('2028-03-01T15:00:00Z')).to, '2028-02-29')
  })
  it('rejeita relógio inválido antes de qualquer carga', () => {
    assert.throws(() => presentationPlan(new Date(NaN)), RangeError)
  })
})
