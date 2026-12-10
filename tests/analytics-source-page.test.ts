import assert from 'node:assert/strict'
import test from 'node:test'

import { resolveSourcePage } from '../lib/analytics-source-page'

test('contatos iniciados em financiamento são atribuídos à página correta', () => {
  assert.equal(resolveSourcePage('/financiamento'), 'financing')
})

test('preserva a atribuição das páginas existentes', () => {
  assert.equal(resolveSourcePage('/'), 'home')
  assert.equal(resolveSourcePage('/comprar'), 'buy')
  assert.equal(resolveSourcePage('/alugar'), 'rent')
  assert.equal(resolveSourcePage('/alugar/longa-temporada'), 'long-term-rent')
  assert.equal(resolveSourcePage('/reservas'), 'short-term-rent')
  assert.equal(resolveSourcePage('/investir'), 'investment')
  assert.equal(resolveSourcePage('/contato'), 'contact')
})
