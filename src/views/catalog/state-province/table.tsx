import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { getCookie, localeLanguage, setCookie } from "@src/utility/Utils"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Card, CardBody } from "reactstrap"
import { useCountry } from "../countries/hooks"
import { useStateProvince } from "./hooks"
import { StateProvinceContext } from "./useContext"
import { getOption } from "@src/utility/stores/getOption"
import { notificationError } from '@components/notifications'
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { apiExternalInterface } from "@src/utility/Common"
import { ExternalInterface } from "@esvndev/es-react-table-interface"
import { userSubject } from "@src/configs/acl/ability"
import Select from "react-select"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import initAbility from "@src/configs/acl/initialAbility"

const ButtonHeader = ({ }: any) => {
  const { t } = useTranslation()
  return (
    <div className='d-flex justify-content-between align-items-center w-100'>
      <div className='bar__action-left'>
        <BreadCrumbsNotLink breadCrumbActive={t('State province')} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
      </div>
    </div>
  )
}

const Table = () => {
  const stageId = userSubject.Province
  const { t } = useTranslation()

  const { setDataItem, setTypeModal, windowSize, handleModalDetail } = useContext(StateProvinceContext)
  // ** States
  const [status, setStatus] = useState<any>(1)
  const [listCountry, setListCountry] = useState([])
  const [countryAssignedTo, setCountryAssignedTo]: any = useState(getCookie('country') ? JSON.parse(getCookie('country')) : "")
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData !== undefined) {
      switch (args.rowInfo.rowData.isActive) {
      case 0:
        setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
        break
      case 1:
        setListContextHide({ list: ['APPROVAL'], type: 'HIDE' })
        break
      case 2:
        setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
        break
      }
    }
  }

  // const paramToolbar: IToolbarTemplate[] = [
  //   {
  //     width: 200,
  //     type: 'select',
  //     placeholder: 'SelectStatus',
  //     data: status,
  //     setData: setStatus,
  //     option: optionStatusActive,
  //     keyCode: 'status',
  //     t,
  //     position: 'left'
  //   },
  //   {
  //     width: 200,
  //     type: 'select',
  //     placeholder: 'Country',
  //     data: countryAssignedTo,
  //     setData: setCountryAssignedTo,
  //     option: listCountry,
  //     keyCode: 'countryId',
  //     t,
  //     position: 'left'
  //   }
  // ]
  // const toolbarTemplate = ToolbarTemplate(paramToolbar)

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
      },
      width: 200,
      type: 'select',
      placeholder: 'SelectStatus',
      data: status,
      setData: setStatus,
      option: optionStatusActive,
      keyCode: 'status',
      t,
      position: 'left'
    },
    {
      template: () => {
        return (
          <div style={{ width: '200px' }}>
            <Select
              value={!isNullOrUndefined(countryAssignedTo) ? listCountry.find((val: any) => val.value === countryAssignedTo?.value) : undefined}
              onChange={(val: any) => {
                if (val?.value !== countryAssignedTo?.value) {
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
      },
      width: 200,
      type: 'select',
      placeholder: 'Country',
      data: countryAssignedTo,
      setData: setCountryAssignedTo,
      option: listCountry,
      keyCode: 'countryId',
      t,
      position: 'left'
    }
  ]

  const {
    checkInit
  } = useStateProvince()

  const {
    getListCountryApi
  } = useCountry()


  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args?.item?.id === 'VIEW') {
        setDataItem(args.rowInfo.rowData)
        handleModalDetail()
      }
    }
  }

  const handleDoubleClick = (args: any) => {
    if (args.rowData) {
      setDataItem(args.rowData)
      handleModalDetail()
    }
  }

  //call api

  useEffect(() => {
    getListCountryApi({}).unwrap()
      .then((rs: any) => {
        setListCountry(rs)
      })
      .catch(() => notificationError(t('getDataError')))
  }, [])

  return (
    <Fragment>
      <div className='table-toolbar'>
        <Card className='table-bar bar__action'>
          <CardBody>
            <ButtonHeader
              setTypeModal={setTypeModal}
              setDataItem={setDataItem}
            />
          </CardBody>
        </Card>
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stageId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[{ field: 'code', order: 'desc' }]}
          queryKeyDataView={[checkInit, status, countryAssignedTo]}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          handleDoubleContextMenuClick={handleDoubleClick}
          listContextHide={listContextHide}
          querySelectDefault={[]}
          contextMenuOpen={contextMenuOpen}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          // paramToolbar={paramToolbar}
          allowResizing
        />
      </div>
    </Fragment>
  )
}

export default Table