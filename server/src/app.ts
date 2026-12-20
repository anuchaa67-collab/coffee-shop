import { Hono } from 'hono'

export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

export const initialMenu: Coffee[] = [
  { id: 1, name: 'Americano', price: 50, type: 'hot', description: 'กาแฟอเมริกาโน', available: true },
  { id: 2, name: 'Iced Latte', price: 60, type: 'iced', description: 'ลาเต้เย็น', available: true },
  { id: 3, name: 'Caramel Frappe', price: 80, type: 'frappe', description: 'คาราเมลแฟรปเป้', available: true },
]

let nextId = Math.max(...initialMenu.map((coffee) => coffee.id)) + 1

export const app = new Hono()
  .get('/api/coffees', (c) => c.json(initialMenu, 200))
  .get('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = initialMenu.find((item) => item.id === id)
    if (!coffee) return c.json({ error: `ไม่พบกาแฟ id ${c.req.param('id')}` }, 404)
    return c.json(coffee, 200)
  })
  .post('/api/coffees', async (c) => {
    let body: Partial<Coffee>
    try {
      body = await c.req.json<Partial<Coffee>>()
    } catch {
      return c.json({ error: 'รูปแบบ JSON ไม่ถูกต้อง' }, 400)
    }

    if (typeof body.name !== 'string' || body.name.trim() === '' ||
        typeof body.price !== 'number' || !Number.isFinite(body.price) ||
        !body.type || !['hot', 'iced', 'frappe'].includes(body.type)) {
      return c.json({ error: 'กรุณาส่ง name ที่ไม่ว่าง, price ที่เป็นตัวเลข และ type ที่ถูกต้อง' }, 400)
    }

    const coffee: Coffee = {
      id: nextId++,
      name: body.name.trim(),
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    }
    initialMenu.push(coffee)
    return c.json(coffee, 201)
  })
  .patch('/api/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = initialMenu.find((item) => item.id === id)
    if (!coffee) return c.json({ error: `ไม่พบกาแฟ id ${c.req.param('id')}` }, 404)

    let body: Partial<Coffee>
    try {
      body = await c.req.json<Partial<Coffee>>()
    } catch {
      return c.json({ error: 'รูปแบบ JSON ไม่ถูกต้อง' }, 400)
    }

    if (body.name !== undefined) {
      if (typeof body.name !== 'string' || body.name.trim() === '') return c.json({ error: 'name ต้องไม่เป็นค่าว่าง' }, 400)
      coffee.name = body.name.trim()
    }
    if (body.price !== undefined) {
      if (typeof body.price !== 'number' || !Number.isFinite(body.price)) return c.json({ error: 'price ต้องเป็นตัวเลข' }, 400)
      coffee.price = body.price
    }
    if (body.type !== undefined) {
      if (!['hot', 'iced', 'frappe'].includes(body.type)) return c.json({ error: 'type ไม่ถูกต้อง' }, 400)
      coffee.type = body.type
    }
    if (body.description !== undefined) coffee.description = body.description
    if (body.available !== undefined) coffee.available = body.available

    return c.json(coffee, 200)
  })
  .delete('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const index = initialMenu.findIndex((item) => item.id === id)
    if (index === -1) return c.json({ error: `ไม่พบกาแฟ id ${c.req.param('id')}` }, 404)
    const deleted = initialMenu.splice(index, 1)[0]
    return c.json(deleted, 200)
  })

export type AppType = typeof app
