export interface Personaltaxrule {
  id: string
  code: string
  name: string
  applyOnPolicy: number
  flatRate: number
  status: number
  isReduce: boolean
  personalReduce: number
  dependentReduce: number
  note: string
}

export interface PersonaltaxruleSumbit extends  Personaltaxrule {

}
export interface IFGetPagingApiParams {
  $keyword: string,
  $skip: number,
  $top: number
}
