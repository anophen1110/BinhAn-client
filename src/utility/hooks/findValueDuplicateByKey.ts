export const findValueDuplicateByKey = (array: any[], key: string[]) => {
  if (array.length === 0 || key.length === 0) {
    return
  }
  const valueA:any = array.reduce((valueA, valueB) => {
    const key_map = key.map((s:any) => valueB[s])
    const key_string = key_map.toString().replaceAll(',', '~~')
    valueA[key_string] = valueA[key_string] || []
    valueA[key_string].push(valueB)
    return valueA
  }, {})    
  Object.keys(valueA).forEach((name: string) => {      
    if (valueA[name]?.length <= 1) {
      delete valueA[name]
    }
  })
  const result = Object.keys(valueA).map((a:any) => ({value: a, rows: valueA[a]}))
  return result    
}