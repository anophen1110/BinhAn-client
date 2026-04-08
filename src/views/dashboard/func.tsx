export interface ILayout_in {
  w: number
  h: number
}

export interface ILayout_out {
  minW: number
  w: number
  minH: number
  h: number
  x: number
  y: number
  i: string
}
export const renderLayout = (arr: ILayout_in[]) => {
  let x: number = 0
  let y: number = 0
  const r: ILayout_out[] = []
  arr.forEach((a, b) => {
    r.push({
      x,
      y,
      minH: a.h,
      h: a.h,
      minW: a.w,
      w: a.w,
      i: (b + 1).toString()
    })
    if (x + a.w >= 12) {
      y = y + a.h
      x = 0
    } else {
      x = x + a.w
    }
  })
  return r
}