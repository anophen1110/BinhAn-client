export const getToken = () => {
  let accessToken = localStorage.getItem('access_token')
  if (!accessToken) {
    const userData:string | null = localStorage.getItem('userData')

    if (userData && userData.length) {
      accessToken = JSON.parse(<string>userData).id_token
    }
  }
  return accessToken
}
