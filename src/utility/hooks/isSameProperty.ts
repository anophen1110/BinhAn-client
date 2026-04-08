import { isNullOrUndefined } from "./isNullOrUndefined"

export const isSameProperty = (items: any[], prop: string) => {
  const data = items.find((a: any) => !isNullOrUndefined(a[prop]))?.[prop]
  return items.filter((x: any) => !isNullOrUndefined(x[prop])).every((item: any) => item[prop] === data)
}