import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import GridTableTemplate from "@components/grid-table-template"
import { getCookie, isObjEmpty, setCookie } from "@src/utility/Utils"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import Select from "react-select"
import {  Card, CardBody} from "reactstrap"
import { useCountry } from "../countries/hooks"
import { useDistrict } from "../district/hooks"
import { useStateProvince } from "../state-province/hooks"
import { headerColumns } from './columns'
import { useWard } from "./hooks"
import { WardContext } from "./useContext"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import { getOption } from "@src/utility/stores/getOption"
import { notificationError } from '@components/notifications'
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { useDebounce } from "@src/utility/hooks/useDebounce"
import { renderFilter } from "@src/utility/Common"

const ButtonHeader = ({ }: any) => {
  const { t } = useTranslation()
  return (
    <div className='d-flex justify-content-between align-items-center w-100'>
      <div className='bar__action-left'>
        <BreadCrumbsNotLink breadCrumbActive={t('Ward')} breadCrumbParent={[{title: t('Catalog'), link: '/catalog'}]}/>
      </div>
    </div>
  )
}

const Table = () => {
  const { t } = useTranslation()
  const { handleModal, setDataItem, setTypeModal, windowSize, handleModalDetail } = useContext(WardContext)
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})

  // ** States
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [data, setData] = useState([])
  const [totalItem, setTotalItem] = useState(0)
  const [status, setStatus] = useState<any>(1)
  const [listStateProvince, setListStateProvince] = useState([])
  const [stateProvinceAssignedTo, setStateProvinceAssignedTo]: any = useState()
  const [listCountry, setListCountry] = useState([])
  const [listDistrict, setListDistrict] = useState([])
  const [districtAssignedTo, setDistrictAssignedTo]: any = useState()
  const [countryAssignedTo, setCountryAssignedTo]: any = useState(getCookie('country') ? JSON.parse(getCookie('country')) : "")
  const [doubleClickData, setDoubleClickData] = useState<any>({})
  const [contextMenuClick, setContextMenuClick] = useState<any>({})
  const [queryFilter, setQueryFilter] = useState<any[]>([])
  const [queryOrder, setQueryOrder] = useState('createdDate;desc')
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [listContextShow, setListContextShow] = useState<any>(undefined)
  const [listContextHide, setListContextHide] = useState<any>(undefined)

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData !== undefined) {
      switch (args.rowInfo.rowData.isActive) {
      case 0:
        setListContextShow({ list: ['APPROVAL'], type: 'SHOW' })
        setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
        break
      case 1:
        setListContextShow({ list: ['CANCEL'], type: 'SHOW' })
        setListContextHide({ list: ['APPROVAL'], type: 'HIDE' })
        break
      case 2:
        setListContextShow({ list: ['APPROVAL'], type: 'SHOW' })
        setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
        break
      }
    }
  }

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
          <div style={{ width: '200px' }}>
            <Select
              value={!isNullOrUndefined(countryAssignedTo) ? listCountry.find((val: any) => val.value === countryAssignedTo?.value) : undefined}
              onChange={(val: any) => {
                if (val?.value !== countryAssignedTo?.value) {
                  setData([])
                  setCountryAssignedTo(val ?? null)
                  setCookie('country', JSON.stringify(val), 365)
                }
              }}
              placeholder={t('Country')}
              classNamePrefix="select"
              className={`react-select`}
              options={listCountry}
              isMulti={false}
              isDisabled={false}
              isClearable={true}
              menuPosition="fixed"
            />
          </div>
        )
      }
    },
    {
      template: () => {
        return (
          <div style={{ width: '200px' }}>
            <Select
              value={!isNullOrUndefined(stateProvinceAssignedTo) ? listStateProvince.find((val: any) => val.value === stateProvinceAssignedTo?.value) : undefined}
              onChange={(val: any) => {
                if (val?.value !== stateProvinceAssignedTo?.value) {
                  setData([])
                  setStateProvinceAssignedTo(val ?? null)
                }
              }}
              placeholder={t('State province')}
              classNamePrefix="select"
              className={`react-select`}
              options={listStateProvince}
              isMulti={false}
              isDisabled={false}
              isClearable={true}
              menuPosition="fixed"
            />
          </div>
        )
      }
    },
    {
      template: () => {
        return (
          <div style={{ width: '200px' }}>
            <Select
              value={!isNullOrUndefined(districtAssignedTo) ? listDistrict.find((val: any) => val.value === districtAssignedTo?.value) : undefined}
              onChange={(val: any) => {
                if (val?.value !== districtAssignedTo?.value) {
                  setData([])
                  setDistrictAssignedTo(val ?? null)
                }
              }}
              placeholder={t('District')}
              classNamePrefix="select"
              className={`react-select`}
              options={listDistrict}
              isMulti={false}
              isDisabled={false}
              isClearable={true}
              menuPosition="fixed"
            />
          </div>
        )
      }
    }
  
  ]
  // ** Effect
  const {
    getWardPagingApi
  } = useWard()

  const {
    getListStateProvinceApi
  } = useStateProvince()

  const {
    getListCountryApi
  } = useCountry()

  const {
    getListDistrictApi
  } = useDistrict()
  const keyword = useDebounce(searchTerm, 500)

  useEffect(() => {
    dataToRender()
  }, [currentPage, pageSize, searchTerm, queryFilter, queryOrder, status, districtAssignedTo, countryAssignedTo, stateProvinceAssignedTo, keyword])


  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])
  useEffect(() => {
    if (contextMenuClick?.item?.id === 'VIEW') {
      setDataItem(contextMenuClick.rowInfo.rowData)
      handleModalDetail()
    }
  }, [contextMenuClick])

  useEffect(() => {
    if (!isObjEmpty(doubleClickData)) {
      setDataItem(doubleClickData.rowData)
      handleModalDetail()
    }
  }, [doubleClickData])

  useEffect(() => {
    getListCountryApi({}).unwrap()
      .then((rs:any) => {
        setListCountry(rs)
      })
      .catch(() => notificationError(t('getDataError')))
  }, [])


  useEffect(() => {
    if (countryAssignedTo) {
      getListStateProvinceApi({ $country: countryAssignedTo.value }).unwrap()
        .then((rs:any) => {
          setListStateProvince(rs)
        })
        .catch(() => notificationError(t('getDataError')))
    }
  }, [countryAssignedTo])

  useEffect(() => {
    if (stateProvinceAssignedTo) {
      getListDistrictApi({ $stateProvince: stateProvinceAssignedTo.value }).unwrap()
        .then((rs:any) => {
          setListDistrict(rs)
        })
        .catch(() => notificationError(t('getDataError')))
    }
  }, [stateProvinceAssignedTo])

  const dataToRender = () => {
    const listKeyOr: any[] = ['status', 'districtId']
    const listDateRange: any[] = []
    const querySelect: any[] = []
    if (isNullOrUndefined(status)) {
      querySelect.filter((a: any) => a.key !== 'status')
    } else {
      querySelect.unshift({ key: 'status', value: status, ope: '==', predicate: ';' })
    }
    if (isNullOrUndefined(districtAssignedTo)) {
      querySelect.filter((a: any) => a.key !== 'districtId')
    } else {
      if (districtAssignedTo?.value) {
        querySelect.unshift({ key: 'districtId', value: districtAssignedTo?.value, ope: '==', predicate: ';' })

      }
    }
    
    const str = renderFilter(queryFilter, querySelect, listKeyOr, listDateRange)
    getWardPagingApi({
      PageSize: pageSize,
      PageNumber: currentPage,
      Order: queryOrder === '' ? 'createdDate;desc' : queryOrder,
      Filter: str,
      Keyword:keyword
    }).unwrap()
      .then((rs:any) => {
        setTimeout(() => {
          setData(rs.items)
        }, 100)
        setTotalItem(rs.totalCount)
      })
      .catch(() => {
        notificationError(t('getDataError'))
      })

  }
  
  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <ButtonHeader
              setTypeModal={setTypeModal}
              setDataItem={setDataItem}
              handleModal={handleModal}
            />
          </CardBody>
        </Card>
        <GridTableTemplate
          resource='tableWards'
          idTable='Wards'
          allowResizing={true}
          height={windowSize.innerHeight - 310}
          queryFilter={queryFilter}
          setQueryFilter={setQueryFilter}
          dataSourceFilter={dataSourceFilter}
          setQueryOrder={setQueryOrder}
          queryOrder={queryOrder}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          dataTable={data}
          columns={headerColumns ?? []}
          showToolbar={true}
          allowFilter={true}
          allowSort={true}
          allowPaging={true}
          setCurrentPage={setCurrentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          totalItem={totalItem}
          showContextMenu={true}
          contextMenuItems={canContextMenuItems}
          setContextMenuClick={setContextMenuClick}
          recordDoubleClick={true}
          setDoubleClickData={setDoubleClickData}
          listContextShow={listContextShow}
          listContextHide={listContextHide}
          contextMenuOpen={contextMenuOpen}
          toolbarTemplate={toolbarTemplate}
        />
      </div>
    </Fragment>
  )
}

export default Table