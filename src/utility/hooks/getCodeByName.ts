import { toNonAccentVietnamese } from "./convertToNonAccentVietnamese"

export const getCodeByName = (name: string) => {
  const list: any[] = name.split(" ").slice(0, 3)
  const code = list.map((a: any) => toNonAccentVietnamese(a.substring(0, 1))?.toUpperCase())
  return code.toString().replaceAll(',', '')
}
