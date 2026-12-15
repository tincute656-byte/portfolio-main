export type DeckDirection = -1 | 1
export type SwipeDirection = DeckDirection | 0

export declare function getNextDeckIndex(index: number, direction: DeckDirection, itemCount: number): number
export declare function getSwipeDirection(startX: number, endX: number, threshold?: number): SwipeDirection
