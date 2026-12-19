import type { Rect, Circle, Vec2 } from '@/types/canvas'

export function checkAABB(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y
}

export function checkCircle(a: Circle, b: Circle): boolean {
  const dx = a.x - b.x
  const dy = a.y - b.y
  const distSq = dx * dx + dy * dy
  const radiusSum = a.radius + b.radius
  return distSq < radiusSum * radiusSum
}

export function checkPointInRect(point: Vec2, rect: Rect): boolean {
  return (
    point.x >= rect.x &&
    point.x <= rect.x + rect.width &&
    point.y >= rect.y &&
    point.y <= rect.y + rect.height
  )
}

export function checkPointInCircle(point: Vec2, circle: Circle): boolean {
  const dx = point.x - circle.x
  const dy = point.y - circle.y
  return dx * dx + dy * dy < circle.radius * circle.radius
}
