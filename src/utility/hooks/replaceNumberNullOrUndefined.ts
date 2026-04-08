export const rplNumber = (d: any) => {
  if (d === null || d === undefined || isNaN(d)) {
    return 0
  } else {
    return d
  }
}
