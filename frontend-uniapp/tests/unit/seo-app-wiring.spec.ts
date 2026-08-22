import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const appPath = path.resolve(__dirname, '..', '..', 'App.vue')
const src = readFileSync(appPath, 'utf8')

describe('App.vue SEO permalink startup', () => {
  it('consumes the prerendered post id and opens it through uni-app routing', () => {
    expect(src).toMatch(/consumeSeoPostId/)
    expect(src).toMatch(/uni\.reLaunch/)
    expect(src).toMatch(/\/pages\/post\/post\?id=/)
  })
})
