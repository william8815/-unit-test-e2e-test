export function differenceBy(array, values, iteratee) {
  if (!Array.isArray(array)) return []

  const sample = array[0] ?? values?.[0]
  const fn = getIteratee(iteratee, sample)
  const exclude = new Set()

  for (const v of values ?? []) {
    exclude.add(fn(v))
  }

  return array.filter(item => !exclude.has(fn(item)))
}

function getIteratee(iteratee, sampleItem) {
  if (typeof iteratee === 'function') {
    return iteratee
  }

  if (typeof iteratee === 'string') {
    if (
      sampleItem != null &&
      typeof sampleItem !== 'object'
    ) {
      throw new TypeError(
        `differenceBy: iteratee '${iteratee}' can only be used on objects`
      )
    }

    return item => item?.[iteratee]
  }

  return x => x
}
