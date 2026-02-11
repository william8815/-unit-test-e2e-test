// 移除 array 的第 n個元素
/**
 * @param {Array} array 
 * @param {Number} n 
 * @returns {Array}
 */
export function drop(array, n = 1) {
  return n === 0 ? array : array.slice(n)
}