export const sumValue = (array:any[], name: string, defaultValue: number) => {
  const value = array?.reduce((a:any, b:any) => {
    return Number(a ?? 0) + Number(b[name] ?? 0)
  }, defaultValue)
  return value ?? defaultValue
}