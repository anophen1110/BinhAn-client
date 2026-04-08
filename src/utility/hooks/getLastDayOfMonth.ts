export const getLastDayOfMonth = (month?: number, year?: number) => {
  const date = new Date()
  const _year = year === undefined ? date.getFullYear() : year
  const _month = month === undefined ? date.getMonth() : month
  return new Date(_year, _month + 1, 0)
}