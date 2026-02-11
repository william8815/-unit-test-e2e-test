// 將所有 falsy value 從 array 中移除
/**
 * @param {Array} array 
 * @returns {Array}
 */
export function compact(array) {
  return array.filter((value) => !!value)
}