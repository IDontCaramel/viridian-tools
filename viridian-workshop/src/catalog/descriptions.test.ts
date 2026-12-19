import { expect, test } from 'vitest'
import { describe } from './descriptions'

test('Viridian player freeze and Apoli powder snow freeze have separate descriptions', () => {
  expect(describe('power_type', 'viridian:freeze').description).toContain('looking around')
  expect(describe('power_type', 'apoli:freeze').description).toContain('powder snow')
})
