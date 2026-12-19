import { checkAABB, checkCircle, checkPointInRect, checkPointInCircle } from '@/utils/collision'

export function useCollision() {
  return {
    checkAABB,
    checkCircle,
    checkPointInRect,
    checkPointInCircle,
  }
}
