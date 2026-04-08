import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import GridTableTemplate from "@components/grid-table-template"
import ModalSortComponent from "@components/sort-component"
import { isObjEmpty } from "@src/utility/Utils"
import { Fragment, useContext, useEffect, useState } from "react"
import * as Icon from "becoxy-icons"
import Select from "react-select"
import { useTranslation } from "react-i18next"
import { Button, Card, CardBody } from "reactstrap"
// ** Table Columns
import { headerColumns, sortColumns } from './columns'
import { useServiceAdd } from "./hooks"
import { ServiceAddContext } from "./useContext"
import { getOption } from "@src/utility/stores/getOption"
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { messageBoxConfirmDelete, notificationError, notificationSuccess } from "@components/notifications"

const Table = () => {
  const { t } = useTranslation()
  const { handleModal, setDataItem, setTypeModal, windowSize, handleModalDetail } = useContext(ServiceAddContext)
  // ** States
  const [searchTerm, setSearchTerm] = useState('')
  //const [statusAssignedTo, setStatusAssignedTo] = useState<number>()
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [data, setData] = useState([])
  const [totalItem, setTotalItem] = useState(0)
  const [status, setStatus] = useState(1)
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  const [contextMenuClick, setContextMenuClick] = useState<any>({})
  const [listContextShow] = useState<any>(undefined)
  const [listContextHide] = useState<any>(undefined)
  const [doubleClickData, setDoubleClickData] = useState<any>({})
  const [openModalSort, setOpenModalSort] = useState(false)
  const [dataSort, setDataSort] = useState([])
  const toolbarTemplate = [
    {
      template: () => {
        return (
          <div className='d-flex justify-content-end'>
            <div style={{ width: '200px' }} className='ms-0'>
              <Select
                value={!isNullOrUndefined(status) ? optionStatusActive.find((val: any) => val.value === status) : ''}
                onChange={(val: any) => {
                  if (val?.value !== status) {
                    setStatus(val?.value ?? '')
                  }
                }}
                placeholder={t('SelectStatus')}
                classNamePrefix="select"
                className={`react-select`}
                options={optionStatusActive}
                menuPosition="fixed"
                isClearable={true}
              />
            </div>
          </div>
        )
      }
    }
  ]
  // ** Effect
  const {
    getServiceAddPagingApi,
    deleteServiceAddApi,
    getListServiceAddApi,
    sortServiceAddApi,
    checkInit
  } = useServiceAdd()

  useEffect(() => {
    dataToRender()
  }, [currentPage, pageSize, searchTerm, checkInit, status])


  useEffect(() => {
    if (!isObjEmpty(contextMenuClick)) {
      if (contextMenuClick.item.id === 'EDIT') {
        setDataItem(contextMenuClick.rowInfo.rowData)
        if (setTypeModal) {
          setTypeModal('Edit')
        }
        handleModal()
      } else if (contextMenuClick.item.id === 'VIEW') {
        setDataItem(contextMenuClick.rowInfo.rowData)
        handleModalDetail()
      } else if (contextMenuClick.item.id === 'ORDER') {
        handleModalSort()
      } else if (contextMenuClick.item.id === 'DELETE') {
        messageBoxConfirmDelete(t, handleDelete, contextMenuClick.rowInfo.rowData.id)
      }
    }
  }, [contextMenuClick])

  useEffect(() => {
    if (!isObjEmpty(doubleClickData)) {
      setDataItem(doubleClickData.rowData)
      handleModalDetail()
    }
  }, [doubleClickData])

  const dataToRender = () => {
    getServiceAddPagingApi({
      $skip: (currentPage - 1) * pageSize,
      $top: pageSize,
      $keyword: searchTerm,
      $status: status
    }).unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          setData(rs.items)
        }, 100)
        setTotalItem(rs.total)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })

  }

  const handleModalSort = () => {
    getListServiceAddApi({}).unwrap()
      .then((rs: any) => {
        setDataSort(rs)
        setOpenModalSort(!openModalSort)
      })
      .catch((ex: any) => console.log(ex))
  }
  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setDataItem({})
      setTypeModal('Add')
    }
  }
  const handleDelete = (id: string) => {
    deleteServiceAddApi(id)
      .unwrap()
      .then((rs: any) => {
        if (rs.isValid) {
          notificationSuccess(t('deleteSuccess'))
        } else {
          notificationError(t('deleteFail'))
        }
      })
      .catch(() => notificationError(t('deleteFail')))
  }

  //view
  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('ServiceAdd')} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.ServiceAdd}>
                  <Button color='primary' onClick={handleAdd} className='me-1 d-flex'>
                    <Icon.Plus fontSize={14} className='me-50' />
                    {t('Add')}
                  </Button>
                </CanPer>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      <GridTableTemplate
        resource='tableSerViceAdd'
        idTable='SerViceAdd'
        height={windowSize.innerHeight - 310}
        // rowHeight={40}
        dataTable={data}
        columns={headerColumns ?? []}
        showToolbar={true}
        allowFilter={false}
        allowSort={false}
        allowPaging={true}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
        totalItem={totalItem}
        showContextMenu={true}
        contextMenuItems={canContextMenuItems}
        setContextMenuClick={setContextMenuClick}
        listContextShow={listContextShow}
        listContextHide={listContextHide}
        //exports={exports}
        allowExcelExport={false}
        recordDoubleClick={true}
        setDoubleClickData={setDoubleClickData}
        toolbarTemplate={toolbarTemplate}
        //allowResizing={true}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        allowResizing={true}
      />
      <ModalSortComponent
        openModal={openModalSort}
        handleModal={handleModalSort}
        data={dataSort}
        setData={setDataSort}
        columns={sortColumns}
        sortApi={sortServiceAddApi} />
    </Fragment>
  )
}

export default Table