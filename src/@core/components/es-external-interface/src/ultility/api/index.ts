import configApi from './config'
import menuApi from './menu'
import genericPermissionApi from './permission'
const api = {
  ...menuApi,
  ...genericPermissionApi,
  ...configApi
}

export default api
