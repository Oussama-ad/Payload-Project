import { getPayload, Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, expect } from 'vitest'

import { POST } from '@/app/api/add-user/route'

let payload: Payload

describe('add-user API route', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('creates a user via POST handler', async () => {
    const body = { name: 'Route Test', email: 'route-test@example.com', age: 28 }

    const req = new Request('http://localhost/api/add-user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    const res: any = await POST(req)
    // NextResponse.json returns a Response-like object
    const data = await (res.json ? res.json() : res.text())

    expect(data).toBeDefined()
    expect(data.message).toContain('User created')

    const users = await payload.find({ collection: 'users', where: { email: { equals: body.email } } })
    expect(users.docs.length).toBeGreaterThan(0)

    // cleanup
    for (const u of users.docs) {
      await payload.delete({ collection: 'users', id: u.id })
    }
  })
})
