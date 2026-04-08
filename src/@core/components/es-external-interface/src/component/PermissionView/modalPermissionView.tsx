import classNames from 'classnames'
import React, { Fragment, useEffect, useState } from "react"
import Scrollbars from "react-custom-scrollbars-2"
import { Button, Card, Modal } from "reactstrap"
import { notificationError, notificationSuccess } from "../../libs/notifications"
import { getCurrentOrganizationId } from "../../func"
import { Menu, Plus, Settings, UserFill, UsersFill } from "becoxy-icons"
import { useTranslation } from "react-i18next"
import ModalHeader from "../../libs/modal-header"
import ModalAddIdentity from "./modal-add-identity"
import TreeViewSelect from '../../libs/tree-view-select'
import api from '../../ultility/api'

interface IProps {
  // t: any
  viewId: string
  openModal: boolean
  handleModal: any
  windowSize: any
}

const ModalPermissionView = (props: IProps) => {
  const {
    // t,
    openModal,
    handleModal,
    windowSize,
    viewId
  } = props

  const [dataItem, setDataItem] = useState<any>({})
  const [dataFunctionTree, setDataFunctionTree]: any[] = useState([])
  const [dataFunction, setDataFunction]: any[] = useState([])
  const [dataPermission, setDataPermission]: any[] = useState([])
  const [selected, setSelected]: any = useState()
  const [mainSidebar, setMainSidebar] = useState(false)
  const productCode = process.env.REACT_APP_PRODUCT_CODE
  const [openModalIdentity, setOpenModalIdentity] = useState<boolean>(false)
  const [checkInit, setCheckInit] = useState(1)
  const handleModalIdentity = () => {
    setOpenModalIdentity(!openModalIdentity)
  }
  
  const { t } = useTranslation()
  const handleMainSidebar = () => setMainSidebar(!mainSidebar)

  const PermissionResolveChildren = (resource: any, result: any[], parent: any[]) => {

    const list = parent.filter((x: any) => x)
    list.push(resource.name)
    resource.children.map((ele: any) => {
      PermissionResolveChildren(ele, result, list)
    })
    result.push({ ...resource, children: {}, title: list })

  }

  const PermissionResolveTree = (data: any) => {
    const result: any[] = []
    data.map((item: any) => {
      PermissionResolveChildren(item, result, [])
    })
    return result
  }

  const renderPermission = () => {
    if (selected) {
      api.genericPermissionApi.getPermissionFunctionApi(selected?.id)
        .then((rs: any) => {
          rs.forEach((ele: any) => {
            const ls: any = []
            selected?.privileges.forEach((item: any) => {
              const index = ele.privileges.findIndex((x: any) => x.privilegeId === item.id)
              if (index > -1) {
                ls.push({ ...item, havePermission: true, privilegePermissionId: ele.privileges[index].id })
              } else {
                ls.push({ ...item, havePermission: false })
              }
            })
            ele.privileges = ls
          })
          setDataPermission(rs)
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }

  useEffect(() => {
    if (selected && checkInit === 1) {
      if (typeof (selected) === 'string') {
        const select = dataFunction?.find((x: any) => x.id === selected)
        if (select) {
          select?.privileges?.map((ele: any) => {
            ele.label = ele.name
            ele.value = ele.id
          })
          setSelected(select)
        }
      } else {
        renderPermission()
      }
    }
  }, [selected, checkInit])

  useEffect(() => {
    if (openModal && productCode) {
      api.genericPermissionApi.getTreePermissionApi({
        productCode,
        code: viewId,
        organizationId: getCurrentOrganizationId()
      })
        .then((rs: any) => {
          setDataFunctionTree(rs?.map((x: any) => ({ ...x, expanded: true })))
          setDataFunction(PermissionResolveTree(rs))
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }, [openModal])

  const Onsubmit = (privilege: any, indexIdentity: any) => {
    if (privilege?.havePermission) {
      if (dataPermission[indexIdentity]?.type === 'role') {
        setCheckInit(0)
        api.genericPermissionApi.deletePermissionGroupUserApi(JSON.stringify([privilege.privilegePermissionId]))
          .then((rs) => {
            if (rs.isValid) {
              privilege.privilegePermissionId = undefined
              privilege.havePermission = false
              setDataPermission([...dataPermission])
              notificationSuccess(t('deleteSuccess'))
              setCheckInit(1)
            } else {
              setCheckInit(2)
              notificationError(t('deleteFail'))
            }
          })
          .catch(() => {
            setCheckInit(2)
            notificationError(t('deleteFail'))
          })
      } else if (dataPermission[indexIdentity]?.type === 'user') {
        setCheckInit(0)
        api.genericPermissionApi.deletePermissionUserApi(JSON.stringify([privilege.privilegePermissionId]))
          .then((rs) => {
            if (rs.isValid) {
              privilege.privilegePermissionId = undefined
              privilege.havePermission = false
              setDataPermission([...dataPermission])
              notificationSuccess(t('deleteSuccess'))
              setCheckInit(1)
            } else {
              setCheckInit(2)
              notificationError(t('deleteFail'))
            }
          })
          .catch(() => {
            setCheckInit(2)
            notificationError(t('deleteFail'))
          })
      }
    } else {
      if (dataPermission[indexIdentity]?.type === 'user') {
        setCheckInit(0)
        api.genericPermissionApi.addPermissionUserApi({ listPrivile: [privilege.id], listUser: [dataPermission[indexIdentity]?.id] })
          .then((rs) => {
            if (rs.isValid) {
              privilege.privilegePermissionId = rs.ruleSetsExecuted[0]
              privilege.havePermission = true
              setDataPermission([...dataPermission])
              notificationSuccess(t('addSuccess'))
              setCheckInit(1)
            } else {
              setCheckInit(2)
              notificationError(t('addFailed'))
            }
          })
          .catch(() => {
            setCheckInit(2)
            notificationError(t('deleteFail'))
          })

      } else if (dataPermission[indexIdentity]?.type === 'role') {
        setCheckInit(0)
        api.genericPermissionApi.addPermissionGroupUserApi({ listPrivile: [privilege.id], listRole: [dataPermission[indexIdentity]?.id] })
          .then((rs) => {
            if (rs.isValid) {
              privilege.privilegePermissionId = rs.ruleSetsExecuted[0]
              privilege.havePermission = true
              setDataPermission([...dataPermission])
              notificationSuccess(t('addSuccess'))
              setCheckInit(1)
            } else {
              setCheckInit(2)
              notificationError(t('addFailed'))
            }
          })
          .catch(() => {
            setCheckInit(2)
            notificationError(t('deleteFail'))
          })
      }
    }
  }

  const handleAdd = () => {
    setDataItem({ ...selected })
    handleModalIdentity()
  }

  return (
    <Fragment>
      <Modal
        isOpen={openModal}
        toggle={handleModal}
        className='modal-dialog-centered modal-fullscreen'
        contentClassName='p-0'
      //   onOpened={handleFormOpened}
      //   onClosed={handleFormClosed}
      >
        <div className='todo-application'>
          <Card>
            <ModalHeader icon={<Settings fontSize={17} className="me-1" />} handleModal={handleModal} title="Phân quyền View" />
          </Card>
          <Card className='table-bar bar__query '>
            <div className='content-area-wrapper content-area-wrapper-custom p-0'>
              <div
                className={classNames('sidebar-left', {
                  show: mainSidebar
                })}
              >
                <div className='sidebar' >
                  <div className='sidebar-content todo-sidebar'
                    style={{
                      display: 'flex',
                      height: 'inherit',
                      transition: 'all .3s ease, background 0s',
                      width: '350px'
                    }}>
                    <div
                      className='todo-app-menu'
                      style={{
                        width: '100%',
                        zIndex: 3
                      }}>
                      <div className='todo-app-menu  h-100'>
                        <Scrollbars
                          autoHide
                          autoHeight
                          autoHeightMax={windowSize.innerHeight - 183}>
                          <TreeViewSelect
                            TreeChild="children"
                            SetSelectNodes={setSelected}
                            dataTree={dataFunctionTree}
                            treeId="id"
                            treeText="name"
                            allowMultiSelection={false}
                          />
                        </Scrollbars>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className='content-right'
                style={{
                  borderLeft: '1px solid #ccc',
                  width: 'calc(100% - 350px)'
                }}
              >
                <div className='content-wrapper'>
                  <div className='content-body'>
                    <div
                      className={classNames('body-content-overlay', {
                        show: mainSidebar
                      })}
                      onClick={handleMainSidebar}
                    ></div>
                    <div className="border-start p-1 d-flex flex-wrap justify-content-between">
                      <div className="d-flex flex-wrap justify-content-start">
                        <div className='sidebar-toggle cursor-pointer d-block d-lg-none me-2 mt-25' onClick={handleMainSidebar}>
                          <Menu fontSize={21} />
                        </div>
                        <strong className="d-flex flex-wrap me-2 p pt-25 pb-25">
                          {selected?.title?.map((ele: any, index: any) => {
                            return (<div className="me-50" key={index}> {t(ele)} {(index < selected?.title.length - 1) ? '>>' : ''}</div>)
                          })}
                        </strong>
                      </div>
                      {selected ? <Button color='primary' onClick={handleAdd} className='me-50 d-flex'>
                        <Plus fontSize={14} className='me-50' />
                        {t('Add identity')}
                      </Button> : <></>}
                      {/* <div className=" pt-25 pb-25" onClick={handleAdd}>
                      {selected ? <span className="cursor-pointer" style={{ textDecoration: 'underline', color: '#eb4619' }}>{t('Add identity')} </span> : <></>}
                    </div> */}
                    </div>
                    <Scrollbars
                      autoHide
                      autoHeight
                      autoHeightMin={windowSize.innerHeight - 160}
                      autoHeightMax={windowSize.innerHeight - 160}>
                      <table className="w-100">
                        <thead>
                          <tr>
                            <th className="border p-75" >{t('Identity')}</th>
                            <th className="border p-75" >{t('Permission')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {dataPermission?.map((identity: any, indexIdentity: number) => {
                            return (<tr key={identity.id}>
                              <td className="border p-75 " >
                                <div className="d-flex justify-content-start align-items-center">
                                  <div className="me-75">
                                    {identity.type === 'role' ? <UsersFill fontSize={17}></UsersFill> : <UserFill fontSize={17}></UserFill>}
                                  </div>
                                  {identity.name}
                                </div>
                              </td>
                              <td className="border p-50">
                                <div className="d-flex">
                                  {
                                    identity?.privileges.map((element: any, index: number) => {
                                      return (
                                        <Button
                                          key={index}
                                          color={element.havePermission ? 'success' : 'secondary'}
                                          className='me-50 p-50'
                                          outline={!element.havePermission}
                                          disabled={!selected}
                                          onClick={() => {
                                            Onsubmit(element, indexIdentity)
                                          }}
                                          style={{ fontSize: '13px', fontWeight: '550' }}>
                                          {element.name}
                                        </Button>
                                      )
                                    })}
                                </div>
                              </td>
                            </tr>)
                          })}
                        </tbody>
                      </table>
                    </Scrollbars>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div >
      </Modal>
      <ModalAddIdentity
        dataItem={dataItem}
        windowSize={windowSize}
        openModal={openModalIdentity}
        handleModal={handleModalIdentity}
        setOpenModal={setOpenModalIdentity}
      />
    </Fragment>
  )
}

export default ModalPermissionView