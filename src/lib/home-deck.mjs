/** @typedef {-1 | 1} DeckDirection */
/** @typedef {-1 | 0 | 1} SwipeDirection */

/**
 * @param {number} index
 * @param {DeckDirection} direction
 * @param {number} itemCount
 */
export function getNextDeckIndex(index, direction, itemCount) {
    if (itemCount <= 0) return 0
    return (((index + direction) % itemCount) + itemCount) % itemCount
}

/**
 * @param {number} startX
 * @param {number} endX
 * @param {number} [threshold]
 * @returns {SwipeDirection}
 */
export function getSwipeDirection(startX, endX, threshold = 48) {
    const distance = endX - startX
    if (Math.abs(distance) < threshold) return 0
    return distance > 0 ? -1 : 1
}
