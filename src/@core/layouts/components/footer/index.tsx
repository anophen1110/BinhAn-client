// ** Icons Import
import { useEffect, useState } from 'react'
import { DropdownMenu, DropdownToggle, UncontrolledDropdown } from 'reactstrap'
//import {useOrganization} from "@src/views/hr/organizations/hook"
import { TreeViewComponent } from '@syncfusion/ej2-react-navigations'
import { isObjEmpty } from '@utils/Utils'

import api from '@src/infra/api'
import { useOrganization } from '@src/redux/hrm/hooks/organization'
import { getWorkflowPagingApi } from '@src/views/workflow/store'
import { handleChangeOrg } from '@store/layout'
import { BeOrganization } from 'becoxy-icons'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const { getOrganizationOptionApi } = useOrganization()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const productCode = process.env.REACT_APP_PRODUCT_CODE

  const [data, setData] = useState([])
  const [currentOrg, setCurrentOrg] = useState<any>({})
  const fields: Object = {
    dataSource: data,
    id: 'value',
    text: 'label',
    child: 'children'
  }

  useEffect(() => {
    redenData()
  }, [])

  // console.log(currentOrg)

  const redenData = () => {
    getOrganizationOptionApi()
      .unwrap()
      .then(async (rs) => {
        await setData(rs)
        const dataLocal = await localStorage.getItem('organization')
        const organization = JSON.parse(dataLocal && dataLocal !== 'undefined' ? dataLocal : 'null')
        if (organization) {
          setCurrentOrg(organization)
          return
        } else {
          if (rs?.[0]) {
            const _orga = {
              id: rs[0].value,
              text: rs[0].name,
              parentID: null,
              selected: false,
              expanded: false,
              isChecked: null,
              hasChildren: false
            }
            setCurrentOrg(_orga)
            localStorage.setItem('organization', JSON.stringify(_orga))
          }
        }
        if (rs.length > 0) {
          handleSelectOrg({ nodeData: { id: rs[0].value, text: rs[0].label } })
        } else {
          navigate('/auth/not-auth')
        }
      })
      .catch(() => {
        handleSelectOrg({ nodeData: null })
      })
  }

  const handleSelectOrg = (val: any) => {
    handleUpdateOrganization(val.nodeData?.id)
    setCurrentOrg(val.nodeData)
    // const thisOrg = {
    //   ...(findItem(data, 'value', val.nodeData?.id) ?? {}),
    //   ...(val.nodeData ?? {})
    // }
    dispatch(handleChangeOrg(val.nodeData))
    if (val.nodeData?.id) {
      // @ts-ignore
      dispatch(getWorkflowPagingApi({ Filter: `organizationId==${val.nodeData?.id};status==1;and$product==${productCode};product==SO;or`, PageNumber: 1, PageSize: 200 }))
    }
  }

  const handleUpdateOrganization = (id: string) => {
    api.accountLogApi
      .updateApi({ organizationId: id })
      .then((rs) => {
        if (rs.isValid) {
        } else {
        }
      })
      .catch((ex) => console.log(ex))
  }
  return (
    <div className="mb-0 d-flex justify-content-between align-items-center">
      <div>
        <UncontrolledDropdown tag="div" className="dropdown-footer nav-item">
          <DropdownToggle tag="a" href="/" className="nav-link dropdown-user-link p-0" onClick={(e) => e.preventDefault()}>
            <div className="user-nav d-flex align-items-center">
              <BeOrganization fontSize={18} className="me-1" />
              <span className="user-name fw-bold">{currentOrg && !isObjEmpty(currentOrg) ? currentOrg.text : 'Chọn tổ chức'}</span>
            </div>
          </DropdownToggle>

          <DropdownMenu tag="div" className="dropdown-menu-media mt-0 pb-0">
            <Scrollbars autoHide autoHeight autoHeightMax={300}>
              <TreeViewComponent id="dropdowntree22" allowEditing={true} cssClass="custom-tree-view" selectedNodes={currentOrg && !isObjEmpty(currentOrg) ? [currentOrg.id] : []} nodeSelecting={(val: any) => handleSelectOrg(val)} fields={fields} />
            </Scrollbars>
          </DropdownMenu>
        </UncontrolledDropdown>
      </div>

      <div className="d-none d-md-inline-block">
        COPYRIGHT © {new Date().getFullYear()}{' '}
        <a href="https://becoxy.com" target="_blank" rel="noopener noreferrer">
          Becoxy
        </a>
        <span className="">, All rights Reserved</span>
      </div>
    </div>
  )
}

export default Footer
