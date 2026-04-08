/* eslint-disable no-var */
/* eslint-disable comma-dangle */
/* eslint-disable semi */
const BASE_URL = process.env.REACT_APP_BASE_URL;
const BASE_URL_EXPORT = process.env.REACT_APP_BASE_URL_EXPORT;
const BASE_URL_IMPORT = process.env.REACT_APP_BASE_URL_IMPORT;
const BASE_URL_IMPORT_VALIDATE = process.env.REACT_APP_BASE_URL_IMPORT_VALIDATE;
const BASE_URL_IMPORT_TEMPLATE = process.env.REACT_APP_BASE_URL_IMPORT_TEMPLATE;
//#region using for token
const getToken = () => {
  let accessToken = localStorage.getItem("access_token");
  if (!accessToken) {
    const userData: string | null = localStorage.getItem("userData");

    if (userData && userData.length) {
      accessToken = JSON.parse(userData).id_token;
    }
  }
  return accessToken;
};
//#endregion

//Using for dowbload template
export const downloadTemplateApiCall = async (
  data: any = {},
  config: any = {},
  timeout: number = 15000,
) => {
  const _url = `${BASE_URL}/${BASE_URL_IMPORT_TEMPLATE}/${encodeURIComponent(
    data.stateId,
  )}`;
  const options: RequestInit = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {}),
    },
    ...config,
  };
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  try {
    const response = await Promise.race([fetch(_url, options), timeoutPromise]);
    if (!response.ok) {
      console.log(`HTTP error! Status: ${response.status}`);
      return null;
    }
    return await response.blob();
  } catch (error) {
    console.log("Error in fetch request:", error);
  }
};
//Using for call api export
export const exportApiCall = async (
  data: any = {},
  config: any = {},
  timeout: number = 15000,
) => {
  const _url = data?.url ? data?.url : `${BASE_URL}/${BASE_URL_EXPORT}`;
  const options: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(config.headers || {}),
    },
    body: JSON.stringify(data),
    ...config,
  };
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  try {
    const response = await Promise.race([fetch(_url, options), timeoutPromise]);
    if (!response.ok) {
      console.log(`HTTP error! Status: ${response.status}`);
      return null;
    }
    return await response.blob();
  } catch (error) {
    console.log("Error in fetch request:", error);
  }
};

//Using for call api import check validate data
export const importApiCallCheckInvalidData = async (
  data: any = {},
  config: any = {},
  timeout: number = 15000,
) => {
  var _url = `${BASE_URL}/${BASE_URL_IMPORT_VALIDATE}`;
  // Cấu hình mặc định cho request
  const options: RequestInit = {
    method: "POST", // Sử dụng phương thức POST
    body: JSON.stringify(data), // Chuyển dữ liệu thành JSON
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`, // Thêm token vào header nếu có
      ...(config.headers || {}),
    },
    ...config, // Hợp nhất config tùy chỉnh
  };

  // Tạo promise cho timeout
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  try {
    // Sử dụng Promise.race để chạy request hoặc timeout
    const response = await Promise.race([fetch(_url, options), timeoutPromise]);

    // Kiểm tra response có thành công không
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Trả về dữ liệu dưới dạng JSON
    return await response.json();
  } catch (error) {
    console.error("Error in fetch request:", error);
    throw error; // Ném lỗi để xử lý bên ngoài
  }
};
//Using for call api import
export const importApiCall = async (
  data: any = {},
  config: any = {},
  timeout: number = 15000,
) => {
  var _url = `${BASE_URL}/${BASE_URL_IMPORT}`;
  // Cấu hình mặc định cho request
  const options: RequestInit = {
    method: "POST", // Sử dụng phương thức POST
    body: JSON.stringify(data), // Chuyển dữ liệu thành JSON
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`, // Thêm token vào header nếu có
      ...(config.headers || {}),
    },
    ...config, // Hợp nhất config tùy chỉnh
  };

  // Tạo promise cho timeout
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  try {
    // Sử dụng Promise.race để chạy request hoặc timeout
    const response = await Promise.race([fetch(_url, options), timeoutPromise]);

    // Kiểm tra response có thành công không
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Trả về dữ liệu dưới dạng JSON
    return await response.json();
  } catch (error) {
    console.error("Error in fetch request:", error);
    throw error; // Ném lỗi để xử lý bên ngoài
  }
};
