// 陣列串接
/**
 * @param {Array} array 
 * @param {Array} values 
 * @returns {Array}
 */
export function concat(array, ...values) {
  for (const value of values) {
    if (Array.isArray(value)) {
      array.push(...value)
    } else {
      array.push(value)
    }
  }
  return array
}