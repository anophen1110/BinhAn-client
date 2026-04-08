import BreadCrumbsNotLink from "@components/breadcrumbs-not-link"
import { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Card, CardBody } from "reactstrap"
import { useCountry } from "./hooks"
import { CountryContext } from "./useContext"
import { localeLanguage } from "@src/utility/Utils"
import { canContextMenuItems } from "./contextMenu"
import { IListOptionFilter } from "@src/domain/models/ITableGrid"
import { apiExternalInterface } from "@src/utility/Common"
import { ExternalInterface, IToolbarTemplate, ToolbarTemplate } from "@esvndev/es-react-table-interface"
import { userSubject } from "@src/configs/acl/ability"
import { getOption } from "@src/utility/stores/getOption"
import initAbility from "@src/configs/acl/initialAbility"

const ButtonHeader = ({ }: any) => {
  const { t } = useTranslation()
  return (
    <div className='d-flex justify-content-between align-items-center w-100'>
      <div className='bar__action-left'>
        <BreadCrumbsNotLink breadCrumbActive={t('Country')} breadCrumbParent={[{ title: t('Catalog'), link: '/catalog' }]} />
      </div>
    </div>
  )
}

const Table = () => {
  const stageId = userSubject.Country
  const { t } = useTranslation()
  const { handleModal, setDataItem, setTypeModal, windowSize, handleModalDetail } = useContext(CountryContext)
  // ** States
  const optionStatusActive = getOption({name: 'TRANG_THAI_SU_DUNG'})
  const [status, setStatus] = useState<number>(1)
  const [dataSourceFilter, setDataSourceFilter] = useState<IListOptionFilter[]>([])
  const [listContextHide, setListContextHide] = useState<any>(undefined)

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

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'SelectStatus',
      data: status,
      setData: setStatus,
      option: optionStatusActive,
      keyCode: 'status',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const {
    checkInit
  } = useCountry()

  useEffect(() => {
    setDataSourceFilter((old: IListOptionFilter[]) => [...old, { key: 'status', data: optionStatusActive }])
  }, [])

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'VIEW') {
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
        <ExternalInterface
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stageId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault= {[{field: 'code', order: 'asc'}]}
          queryKeyDataView={[checkInit, status]}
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
          paramToolbar={paramToolbar}
          allowResizing
        />
      </div>
    </Fragment>
  )
}

export default Table