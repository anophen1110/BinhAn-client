import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import GridTableTemplate from "@components/grid-table-template"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import Select from "react-select"
import { Card, CardBody } from "reactstrap"
import Swal from 'sweetalert2'
import withReactContent from "sweetalert2-react-content"
// import classnames from 'classnames'
import { headerColumns } from './columns'
import { useExchangeRate } from "./hooks"
import { ExchangeRateContext } from "./useContext"
import { getCookie, isObjEmpty, setCookie } from "@src/utility/Utils"
import { useCurrency } from "../currency/hooks"
import { getOption } from "@src/utility/stores/getOption"
import { notificationError } from '@components/notifications'
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { canContextMenuItems } from "./contextMenu"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { renderFilter } from "@src/utility/Common"

const MySwal = withReactContent(Swal)

const Table = () => {
  const { t } = useTranslation()

  const { setDataItem, windowSize, handleModalDetail } = useContext(ExchangeRateContext)
  // ** States
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [data, setData] = useState([])
  const [totalItem, setTotalItem] = useState(0)
  const [doubleClickData, setDoubleClickData] = useState<any>({})
  const [optionCurrency, setOptionCurrency] = useState([])
  const [currency, setCurrency]: any = useState(getCookie('currencyCode') ? JSON.parse(getCookie('currencyCode')) : "")
  const [status, setStatus] = useState<any>(1)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [queryFilter, setQueryFilter] = useState<any[]>([])
  const [queryOrder, setQueryOrder] = useState('createdDate;desc')
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const [contextMenuClick, setContextMenuClick] = useState<any>({})

  const toolbarTemplate = [
    {
      template: () => {
        return (
          <div style={{ width: '200px' }} className='ms-0'>
            <Select
              value={!isNullOrUndefined(status) ? optionStatusActive.find((val: any) => val.value === status) : null}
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
        )
      }
    },
    {
      template: () => {
        return (
          <div style={{ width: '200px' }} className='ms-0'>
            <Select
              value={!isNullOrUndefined(currency) ? optionCurrency.find((val: any) => val.value === currency?.value) : undefined}
              onChange={(val: any) => {
                if (val && val?.value !== currency?.value) {
                  setCurrency(val ?? null)
                  setCookie('currencyCode', JSON.stringify(val), 365)
                } else {
                  setCurrency('')
                  setCookie('currencyCode', JSON.stringify(''), 365)
                }
              }}
              placeholder={t('SelectCurrency')}
              classNamePrefix="select"
              className={`react-select`}
              options={optionCurrency}
              menuPosition="fixed"
              isMulti={false}
              isDisabled={false}
              isClearable={true}
            />
          </div>
        )
      }
    }
  ]

  const {
    getExchangeRatePagingApi,
    checkInit
  } = useExchangeRate()

  const {
    getListCurrencyApi
  } = useCurrency()
  const keyword = useDebounce(searchTerm, 500)

  useEffect(() => {
    dataToRender()
  }, [currentPage, rowsPerPage, queryFilter, queryOrder, status, checkInit, currency, keyword])


  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])
  useEffect(() => {
    getListCurrencyApi({}).unwrap()
      .then((rs) => {
        setOptionCurrency(rs)
      })
      .catch(() => notificationError(t('getDataError')))
  }, [])
  useEffect(() => {
    if (!isObjEmpty(contextMenuClick?.rowInfo?.rowData)) {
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
    const listKeyOr: any[] = ['status', 'currencyId']
    const listDateRange: any[] = []
    const querySelect: any[] = []
    if (isNullOrUndefined(status)) {
      querySelect.filter((a: any) => a.key !== 'status')
    } else {
      querySelect.unshift({ key: 'status', value: status, ope: '==', predicate: ';' })
    }
    if (isNullOrUndefined(currency.value)) {
      querySelect.filter((a: any) => a.key !== 'currencyId')
    } else {
      querySelect.unshift({ key: 'currencyId', value: currency.value, ope: '==', predicate: ';' })
    }

    const str = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    getExchangeRatePagingApi({
      Filter: str,
      Order: queryOrder === '' ? 'createdDate;desc' : queryOrder,
      PageNumber: currentPage,
      PageSize: rowsPerPage,
      Keyword: keyword
    }).unwrap()
      .then((rs) => {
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
            <div className='d-flex justify-content-between align-items-center w-100'>
              <div className='bar__action-left'>
                <BreadCrumbsNotLink breadCrumbActive={t('ExchangeRate')} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
              </div>
            </div>
          </CardBody>
        </Card>

      </div>
      <GridTableTemplate
        resource='tableExchangeRates'
        idTable='ExchangeRates'
        height={windowSize.innerHeight - 180}
        dataTable={data}
        columns={headerColumns ?? []}
        showToolbar={true}
        allowFilter={true}
        allowSort={true}
        queryFilter={queryFilter}
        setQueryFilter={setQueryFilter}
        dataSourceFilter={dataSourceFilter}
        queryOrder={queryOrder}
        setQueryOrder={setQueryOrder}
        showPagination={true}
        setCurrentPage={setCurrentPage}
        pageSize={rowsPerPage}
        setPageSize={setRowsPerPage}
        totalItem={totalItem}
        showContextMenu={true}
        contextMenuItems={canContextMenuItems}
        setContextMenuClick={setContextMenuClick}
        allowPaging={true}
        recordDoubleClick={true}
        setDoubleClickData={setDoubleClickData}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        toolbarTemplate={toolbarTemplate}
        allowResizing={true}
      />
    </Fragment>
  )
}

export default Table