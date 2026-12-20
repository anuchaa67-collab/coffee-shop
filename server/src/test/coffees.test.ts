import { beforeEach, describe, expect, it } from 'vitest'
import { app, initialMenu } from '../app.ts'

function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

const originalMenu = initialMenu.map((coffee) => ({ ...coffee }))

beforeEach(() => {
  initialMenu.splice(0, initialMenu.length, ...originalMenu.map((coffee) => ({ ...coffee })))
})

describe('Coffee API', () => {
  it('GET /api/coffees แสดงเมนูทั้งหมดเป็น array และได้ 200', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })

  it('POST เพิ่มเมนูได้ 201 และนำ id ไป GET ได้ 200', async () => {
    const postRes = await sendJson('POST', '/api/coffees', {
      name: 'Test Coffee', type: 'hot', price: 50,
    })
    expect(postRes.status).toBe(201)
    const created = await postRes.json() as { id: number }

    const getRes = await app.request(`/api/coffees/${created.id}`)
    expect(getRes.status).toBe(200)
  })

  it('POST ข้อมูลไม่ครบได้ 400', async () => {
    const res = await sendJson('POST', '/api/coffees', {
      name: 'Incomplete Coffee', type: 'hot',
    })
    expect(res.status).toBe(400)
  })

  it('PATCH เปลี่ยน available เป็น false ได้', async () => {
    const res = await sendJson('PATCH', '/api/coffees/1', { available: false })
    expect(res.status).toBe(200)
    const updated = await res.json() as { available: boolean }
    expect(updated.available).toBe(false)
  })

  it('DELETE id ที่ไม่มีได้ 404', async () => {
    const res = await app.request('/api/coffees/9999', { method: 'DELETE' })
    expect(res.status).toBe(404)
  })
})
