export const removeDuplicateArray = (_data: any[]) => {
  const data = (_data === null || _data === undefined) ? [] : _data
  const uniqueArray = data.filter((value: any, index: any) => {
    const _value = JSON.stringify(value)
    return (
      index === _data.findIndex((d: any) => {
        return JSON.stringify(d) === _value
      })
    )
  })
  return uniqueArray
}
