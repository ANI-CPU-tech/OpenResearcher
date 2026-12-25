import { describe, expect, it } from 'vitest'
import { appName } from '../src/main/profile'

describe('profile', () => {
  it('development does not use the profile of the installed app', () => {
    expect(appName(true)).toBe('OpenResearcher')
    expect(appName(false)).not.toBe(appName(true))
  })
})
