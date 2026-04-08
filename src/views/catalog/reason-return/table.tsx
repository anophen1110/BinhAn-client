import GridTableTemplate from "@components/grid-table-template"
import React, { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import Select from "react-select"
import {
  Button,
  Card,
  CardBody
} from "reactstrap"
import { headerColumns } from './columns'
import { ReasonReturnContext, IContext } from "./useContext"
import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import * as Icon from "becoxy-icons"
import { useReasonReturn } from "./hooks"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { notificationError, notificationSuccess, messageBoxConfirmDelete } from '@components/notifications'
import { getOption } from "@src/utility/stores/getOption"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { isObjEmpty } from '@utils/Utils'
import { CanPer } from '@utils/context/Can'
import { userAction, userSubject } from "@configs/acl/ability"
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { renderFilter } from "@src/utility/Common"

const Table = () => {
  const { t } = useTranslation()
  const {
    getReasonReturnPagingApi,
    deleteReasonReturnApi,
    checkInit
  } = useReasonReturn()
  const { handleModal, setDataItem, setTypeModal, windowSize, handleModalDetail } = useContext<IContext>(ReasonReturnContext)
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  // ** States
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [contextMenuClick, setContextMenuClick] = useState<any>({})
  const [doubleClickData, setDoubleClickData] = useState<any>({})
  const [data, setData] = useState<any>([])
  const [status, setStatus] = useState<any>(1)
  const [totalItem, setTotalItem] = useState<number>(0)

  const [queryOrder, setQueryOrder] = useState('createdDate;desc')
  const [queryFilter, setQueryFilter] = useState<any[]>([])
  const listKeyOr: any[] = ['status']
  const listDateRange: any[] = []
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])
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
                    setStatus(val?.value ?? null)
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
  const keyword = useDebounce(searchTerm, 500)
  useEffect(() => {
    dataToRender()
  }, [keyword, currentPage, checkInit, queryFilter, pageSize, queryOrder, status])

  const dataToRender = () => {
    const querySelect: any[] = []
    if (isNullOrUndefined(status)) {
      querySelect.filter((a: any) => a.key !== 'status')
    } else {
      querySelect.unshift({ key: 'status', value: status, ope: '==', predicate:  ';' })
    }

    const str = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)

    getReasonReturnPagingApi({
      Filter: str,
      Order: queryOrder === '' ? 'createdDate;desc' : queryOrder,
      PageNumber: currentPage,
      PageSize: pageSize,
      Keyword: keyword
    })
      .unwrap()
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

  useEffect(() => {
    if (contextMenuClick.item?.id === 'EDIT') {
      setDataItem(contextMenuClick.rowInfo.rowData)
      if (setTypeModal) {
        setTypeModal('Edit')
      }
      handleModal()
    } else if (contextMenuClick.item?.id === 'VIEW' || contextMenuClick.item?.id === 'DBCLICK') {
      setDataItem(contextMenuClick.rowInfo.rowData)
      handleModalDetail()
    } else if (contextMenuClick.item?.id === 'DELETE') {
      messageBoxConfirmDelete(t, handleDelete, contextMenuClick.rowInfo.rowData.id)
    }
  }, [contextMenuClick])

  useEffect(() => {
    if (!isObjEmpty(doubleClickData)) {
      setDataItem(doubleClickData.rowData)
      handleModalDetail()
    }
  }, [doubleClickData])

  const handleDelete = (id: string) => {
    deleteReasonReturnApi(id)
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

  const handleAdd = () => {
    handleModal()
    if (setTypeModal) {
      setTypeModal('Add')
    }
  }


  //view
  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('Reason return')} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
              </div>
              <div className='bar__action-right d-flex'>
                <CanPer I={userAction.ADD} a={userSubject.ReasonReturn}>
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
        resource='SalaryProfile'
        idTable='tableSalary'
        height={windowSize.innerHeight - 180}
        // rowHeight={40}
        dataTable={data}
        columns={headerColumns ?? []}
        showToolbar={true}
        allowFilter={true}
        allowSort={true}
        showPagination={true}
        dataSourceFilter={dataSourceFilter}
        queryFilter={queryFilter}
        setQueryFilter={setQueryFilter}
        queryOrder={queryOrder}
        setQueryOrder={setQueryOrder}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
        totalItem={totalItem}
        showContextMenu={true}
        contextMenuItems={canContextMenuItems}
        setContextMenuClick={setContextMenuClick}
        allowPaging={true}
        toolbarTemplate={toolbarTemplate}
        setDoubleClickData={setDoubleClickData}
        recordDoubleClick={true}
        allowResizing={true}
      />
    </Fragment>
  )
}

export default Table