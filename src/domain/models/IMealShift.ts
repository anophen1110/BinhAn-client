export interface MealShifts {
  id: string
  code: string
  name: string
  startTime:  Date | undefined 
  endTime:  Date | undefined 
  price: number
  note: any
  status: number
}

export interface MealShift {
  id: string
  code: string
  name: string
  startTime: Date | undefined
  endTime: Date | undefined
  price: number
  note: string
  status: number
}
export interface MealShiftSubmit extends MealShift {

}

export interface MealShiftAdd {
  code: string
  name: string
  startTime: string
  endTime: string
  price: number
  note: string
  status: number
}
export interface MealShiftEdit {
  id: string
  code: string
  name: string
  startTime: string
  endTime: string
  price: number
  note: string
  status: number
}
export interface StartTime {
  ticks: number
}

export interface EndTime {
  ticks: number
}

export interface IFGetPagingApiParams {
  $keyword: string,
  $skip: number,
  $top: number
}
