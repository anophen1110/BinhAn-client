export interface IFDataBanks {
  id: string
  code: string
  name?: string
  shortName?: string
  englishName?: string
  swiftCode?: string
  address?: string
  displayOrder: number
  status: number
  note?: string
  image?: string
}

export interface IFListBoxBanksApi {
  $status?: number
  $keyword?: string
}