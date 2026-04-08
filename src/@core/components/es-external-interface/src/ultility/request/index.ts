export const BASE_URL = process.env.REACT_APP_BASE_URL
//get-option
const BASE_URL_TABLE_GET_OPTION = "api/config/get-config"
//get-table-config
const BASE_URL_TABLE_GET_CONFIG = "api/config/get-table-config"
//get-dataview
const BASE_URL_TABLE_GET_DATA_VIEW = "api/config/get-dataview"
//tableconfig-add-edit-delete
const BASE_URL_TABLE_INIT_VIEW = "api/config/tableconfig-add-edit-delete"
export const CDN_URL_VIEW = process.env.REACT_APP_CDN_URL_VIEW
//#region using for token
export const getToken = () => {
  let accessToken = localStorage.getItem("access_token")
  if (!accessToken) {
    const userData: string | null = localStorage.getItem("userData")

    if (userData && userData.length) {
      accessToken = JSON.parse(userData).id_token
    }
  }
  return accessToken
}
//#endregion

//Max time delay
const TIME_WAIT = 30000

//Using for get data table view
// export const apiGetOption = async (
//   data: Record<string, any> = {},
//   config: RequestInit = {},
//   timeout: number = TIME_WAIT
// ) => {
//   const queryParams = new URLSearchParams(data).toString()
//   const _url = `${BASE_URL}/${BASE_URL_TABLE_GET_OPTION}${
//     queryParams ? `?${queryParams}` : ""
//   }`

//   const options: RequestInit = {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${getToken()}`,
//       ...(config.headers || {})
//     },
//     ...config
//   }

//   const timeoutPromise = new Promise<never>((_, reject) => {
//     setTimeout(() => reject(new Error("Request timed out")), timeout)
//   })

//   try {
//     const response = await Promise.race([fetch(_url, options), timeoutPromise])
//     if (!response.ok) {
//       console.error(`HTTP error! Status: ${response.status}`)
//       return null
//     }
//     return await response.json() // Trả về JSON
//   } catch (error) {
//     console.error("Error in fetch request:", error)
//     return null
//   }
// }

//Using for get data view in table index
export const apiTableConfig = async (
  data: any = {},
  baseUrl?: any,
  config: any = {},
  timeout: number = TIME_WAIT
) => {
  const _url = `${baseUrl ?? BASE_URL}/${BASE_URL_TABLE_GET_CONFIG}`
  const options: RequestInit = {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {})
    },
    ...config
  }
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout)
  })
  try {
    const res = await Promise.race([fetch(_url, options), timeoutPromise])
    if (!res.ok) {
      console.log(`HTTP error! Status: ${res.status}`)
      return ""
    }
    return await res.json()
  } catch (e) {
    console.log(e)
    return ""
  }
}

//Using for get data view in table index
export const apiGetDataView = async (
  data: any = {},
  baseUrl?: any,
  config: any = {},
  timeout: number = TIME_WAIT
) => {
  const _url = `${baseUrl ?? BASE_URL}/${BASE_URL_TABLE_GET_DATA_VIEW}`
  const options: RequestInit = {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {})
    },
    ...config
  }
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout)
  })
  try {
    const res = await Promise.race([fetch(_url, options), timeoutPromise])
    if (!res.ok) {
      console.log(`HTTP error! Status: ${res.status}`)
      return ""
    }
    return await res.json()
  } catch (e) {
    console.log(e)
    return ""
  }
}


//Using for get data view in table index
export const apiTableconfigAddEditDelete = async (
  data: any = {},
  baseUrl?: any,
  config: any = {},
  timeout: number = TIME_WAIT
) => {
  const _url = `${baseUrl ?? BASE_URL}/${BASE_URL_TABLE_INIT_VIEW}`
  const options: RequestInit = {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {})
    },
    ...config
  }
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout)
  })
  try {
    const res = await Promise.race([fetch(_url, options), timeoutPromise])
    if (!res.ok) {
      console.log(`HTTP error! Status: ${res.status}`)
      return ""
    }
    return await res.json()
  } catch (e) {
    console.log(e)
    return ""
  }
}

//Thêm đối tượng phân quyền
export const apiAddResource = async (
  data: any = {},
  baseUrl?: any,
  config: any = {},
  timeout: number = TIME_WAIT
) => {
  const _url = `${baseUrl ?? BASE_URL}/api/genericresource/add`
  const options: RequestInit = {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {})
    },
    ...config
  }
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout)
  })
  try {
    const res = await Promise.race([fetch(_url, options), timeoutPromise])
    if (!res.ok) {
      console.log(`HTTP error! Status: ${res.status}`)
      return ""
    }
    return await res.json()
  } catch (e) {
    console.log(e)
    return ""
  }
}

//Sửa đối tượng phân quyền
export const apiEditResource = async (
  data: any = {},
  baseUrl?: any,
  config: any = {},
  timeout: number = TIME_WAIT
) => {
  const _url = `${baseUrl ?? BASE_URL}/api/genericresource/edit`
  const options: RequestInit = {
    method: "PUT",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {})
    },
    ...config
  }
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout)
  })
  try {
    const res = await Promise.race([fetch(_url, options), timeoutPromise])
    if (!res.ok) {
      console.log(`HTTP error! Status: ${res.status}`)
      return ""
    }
    return await res.json()
  } catch (e) {
    console.log(e)
    return ""
  }
}

//Xóa đối tượng phân quyền
export const apiDeleteResource = async (
  listId: string[],
  baseUrl?: any,
  config: any = {},
  timeout: number = TIME_WAIT
) => {
  const _url = `${baseUrl ?? BASE_URL}/api/genericresource/delete`
  const options: RequestInit = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {})
    },
    body: JSON.stringify(listId),
    ...config
  }
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout)
  })
  try {
    const res = await Promise.race([fetch(_url, options), timeoutPromise])
    if (!res.ok) {
      console.log(`HTTP error! Status: ${res.status}`)
      return ""
    }
    return await res.json()
  } catch (e) {
    console.log(e)
    return ""
  }
}

//Lấy danh sách View có quyền xem
export const apiGetViewPermission = async (
  data: {
    productCode: string
    code: string // Mã chức năng hay ViewId, StateId
    type?: string // Quyền: OPEN, EDIT, DELETE
    organizationId?: string 
  },
  baseUrl?: any,
  config: RequestInit = {},
  timeout: number = TIME_WAIT
) => {
  const queryParams = new URLSearchParams(data).toString()
  const _url = `${baseUrl ?? BASE_URL}/api/genericresource/get-view-permission${
    queryParams ? `?${queryParams}` : ""
  }`

  const options: RequestInit = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {})
    },
    ...config
  }

  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout)
  })

  try {
    const response = await Promise.race([fetch(_url, options), timeoutPromise])
    if (!response.ok) {
      console.error(`HTTP error! Status: ${response.status}`)
      return null
    }
    return await response.json()
  } catch (error) {
    console.error("Error in fetch request:", error)
    return null
  }
}