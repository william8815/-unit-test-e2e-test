// 填充 array 的第 n 個元素

/**
 * @param {Array} array 
 * @param {any} value 
 * @param {Number} start 
 * @param {Number} end 
 * @returns {Array}
 */
export function fill(array, value, start = 0, end = array.length) {
  let arr = []
  for (let i = 0; i < array.length; i++) {
    if (i >= start && i < end) {
      arr.push(value)
    } else {
      arr.push(array[i])
    }
  }

  return arr
}