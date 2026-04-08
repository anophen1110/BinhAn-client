import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import GridTableTemplate from "@components/grid-table-template"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import Select from "react-select"
import { Card, CardBody } from "reactstrap"
import { headerColumns } from './columns'
import { useCurrency } from "./hooks"
import { CurrencyContext } from "./useContext"
import { isObjEmpty } from "@src/utility/Utils"
import { notificationError } from "@components/notifications"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { getOption } from "@src/utility/stores/getOption"
import { canContextMenuItems } from "./contextMenu"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { IGridColumns } from "@src/domain/interfaces/IGridColumns"
import { renderFilter } from "@src/utility/Common"

const ButtonHeader = ({ }: any) => {
  const { t } = useTranslation()
  return (
    <div className='d-flex justify-content-between align-items-center w-100'>
      <div className='bar__action-left'>
        <BreadCrumbsNotLink breadCrumbActive={t('Currency')} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
      </div>
    </div>
  )
}


const Table = () => {
  const { t } = useTranslation()
  const { handleModal, setDataItem, setTypeModal, windowSize, handleModalDetail } = useContext(CurrencyContext)
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  // ** States
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState([])
  const [totalItem, setTotalItem] = useState(0)
  const [doubleClickData, setDoubleClickData] = useState<any>({})
  const [status, setStatus] = useState<number>(1)
  const [contextMenuClick, setContextMenuClick] = useState<any>({})
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [queryFilter, setQueryFilter] = useState<any[]>([])
  const [queryOrder, setQueryOrder] = useState('createdDate;desc')
  const {
    getCurrencyPagingApi
  } = useCurrency()
  const keyword = useDebounce(searchTerm, 500)
  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])
  useEffect(() => {
    dataToRender()
  }, [currentPage, rowsPerPage, queryFilter, queryOrder, status, keyword])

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

  useEffect(() => {
    if (!isObjEmpty(contextMenuClick)) {
      if (contextMenuClick.item.id === 'VIEW') {
        setDataItem(contextMenuClick.rowInfo.rowData)
        handleModalDetail()
      }
    }
  }, [contextMenuClick])

  useEffect(() => {
    if (!isObjEmpty(doubleClickData)) {
      setDataItem(doubleClickData.rowData)
      handleModalDetail()
    }
  }, [doubleClickData])

  //call api
  //getDataTable
  const dataToRender = () => {
    const listKeyOr: any[] = ['status']
    const listDateRange: any[] = headerColumns.filter((a: IGridColumns) => a?.typeFilter === 'DateRange').map((a: IGridColumns) => a?.field ?? '')
    const querySelect: any[] = []
    if (isNullOrUndefined(status)) {
      querySelect.filter((a: any) => a.key !== 'status')
    } else {
      querySelect.unshift({ key: 'status', value: status, ope: '==', predicate: ';' })
    }
    const str = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    getCurrencyPagingApi({
      Filter: str,
      Order: queryOrder === '' ? 'createdDate;desc' : queryOrder,
      PageNumber: currentPage,
      PageSize: rowsPerPage,
      Keyword: keyword
    }).unwrap()
      .then((rs: any) => {
        setTimeout(() => {
          setData(rs.items)
        }, 100)
        setTotalItem(rs.totalCount)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })

  }


  //view
  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <ButtonHeader
              setTypeModal={setTypeModal}
              setDataItem={setDataItem}
              handleModal={handleModal} />
          </CardBody>
        </Card>
        <GridTableTemplate
          resource='tableCurrencys'
          idTable='Currencys'
          height={windowSize.innerHeight - 315}
          dataTable={data}
          columns={headerColumns ?? []}
          showToolbar={true}
          allowFilter={true}
          allowSort={true}
          allowPaging={true}
          queryFilter={queryFilter}
          setQueryFilter={setQueryFilter}
          dataSourceFilter={dataSourceFilter}
          queryOrder={queryOrder}
          setQueryOrder={setQueryOrder}
          setCurrentPage={setCurrentPage}
          pageSize={rowsPerPage}
          setPageSize={setRowsPerPage}
          totalItem={totalItem}
          showContextMenu={true}
          contextMenuItems={canContextMenuItems}
          setContextMenuClick={setContextMenuClick}
          recordDoubleClick={true}
          setDoubleClickData={setDoubleClickData}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          toolbarTemplate={toolbarTemplate}
          allowResizing={true}
        />
      </div>
    </Fragment>
  )
}

export default Table