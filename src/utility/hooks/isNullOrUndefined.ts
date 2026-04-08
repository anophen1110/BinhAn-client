export const isNullOrUndefined = (d: any) => {
  if (d === null || d === undefined) {
    return true
  }
  return false
}
export const isStringNullOrEmpty = (d: any) => {  
  if (d === null || d === undefined || d === '' || (d ?? '').toString().trim() === '') {
    return true
  }
  return false
}
export const isNumberEmptyOrZero = (number: number | string | undefined | null) => {
  return number === 0 || isNaN(Number(number)) || isStringNullOrEmpty(number)
}
export const is_valid_uuid = (d: any) => {  
  if (d === null || d === undefined || d === '' || d === '00000000-0000-0000-0000-000000000000' || (d ?? '').trim() === '') {
    return true
  }
  return false
}