// 陣列差集
/**
 * @param {Array} array 
 * @param {Array} values 
 * @returns {Array}
 */
export function difference(array, ...values) {
  if (!array?.length) return []

  let exclude = new Set()
  for(const item of values) {
    if (Array.isArray(item)) {
      item.forEach(item => exclude.add(item))
    }
  }

  return array.filter(item => !exclude.has(item))
}