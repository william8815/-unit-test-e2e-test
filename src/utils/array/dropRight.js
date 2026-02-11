// 移除 array 的倒數第 n 個元素

/**
 * @param {Array} array 
 * @param {Number} n 
 * @returns {Array}
 */
export function dropRight(array, n = 1) {
  return n === 0 ? array : array.slice(0, -n)
}