import React, { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from 'react-i18next'
import { TableConfigsContext } from "./useContext"
import Swal from 'sweetalert2'
import { canContextMenuItems } from "./contextMenu"
import withReactContent from "sweetalert2-react-content"
import api from "../../ultility/api"
import { IContextMenu, IRowSelected } from "../../ultility/any/ITableGrid"
import { isNullOrUndefined, loginId, renderCodeScreen } from "../../func"
import { IButtonToolbar, IToolbarTemplate } from "../../ultility/Export"
import { ToolbarTemplate } from "../ToolbarTemplate"
import ModalComponentSetting from "./modalSetting"
import { HeaderExternalInterface } from "../Header"
import { ExternalInterfaceExtend } from "../ExternalInterface"
import { localeLanguage } from "../ExternalInterface/func"
import { ContextMenuItems } from "../../ultility/any/constantContextMenu"
import { notificationError, notificationSuccess } from "../../libs/notifications"

interface II {
  userAction: any
  CanPer: any
  initAbility: any
  getOption: any
  useConfig: any
}
const TableTargetSetup = (props: II) => {
  const { userAction, CanPer, initAbility, getOption, useConfig } = props
  const { t } = useTranslation()
  const MySwal = withReactContent(Swal)
  const { windowSize, openModalOrder, setTypeModal, typeModal, handleModalOrder } = useContext(TableConfigsContext)
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [dataItem, setDataItem] = useState<any>({})
  const [optionDB, setOptionDB] = useState<any[]>([])
  const [optionSchema, setOptionSchema] = useState<any[]>([])
  const [checkInit, setCheckInit] = useState<any>(1)
  const [para, setPara] = useState({
    subSystem: null,
    db: null
  })
  const stateId = 'sys_table_config_viewId'

  useEffect(() => {
    api.configApi.getSystemOption({ stateId: 'GetDbName' })
      .then((rs: any) => {
        setOptionDB(JSON.parse(rs?.[0]?.text ?? '[]'))
      }
      )
  }, [])

  useEffect(() => {
    if (para.db) {
      api.configApi.getSystemOption({ stateId: JSON.stringify([{ stateId: 'getSchema', db: para.db }]) })
        .then((rs: any) => {
          setOptionSchema(JSON.parse(rs?.[0]?.text ?? '[]'))
        }
        )
    }
  }, [para.db])

  const handleAdd = () => {
    handleModalOrder('modalAdd', openModalOrder.modalAdd)
    setTypeModal('Add')
  }

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      if (args.item.id === 'VIEW') {
        if (setTypeModal) {
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
          setTypeModal('View')
          setDataItem(args.rowInfo?.rowData.viewId)
        }
        // getById(handleModal, rowData.id)
      } else if (args.item.id === 'EDIT') {
        if (setTypeModal) {
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
          setTypeModal('Edit')
          setDataItem(args.rowInfo?.rowData.viewId)
        }
      } else if (args.item.id === 'DELETE') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('confirmDeleteText'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Delete'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            const listdata = { viewId: args.rowInfo?.rowData.viewId, createdBy: loginId }
            setCheckInit(0)
            api.configApi.tableconfigAddEditDelete({
              Action: 'Delete',
              JData: JSON.stringify(listdata),
              JDetail: JSON.stringify({})
            }).then((rs) => {
              if (rs.isValid) {
                setCheckInit(1)
                notificationSuccess(t('deleteSuccess'))
              } else {
                setCheckInit(2)
                
              }
            }).catch(() => {
              setCheckInit(2)
              notificationError(t('deleteFail'))
            })
          }
        })
      }
    }
  }

  const listContext = (actions: string[]) => {
    const result = actions.map(x => {
      const perm = ContextMenuItems.find((a: IContextMenu) => a.key === x)
      if (perm) {
        return initAbility.can(userAction[perm?.action as keyof typeof userAction], renderCodeScreen()) && x
      } else {
        return false
      }
    })
    return result.filter(Boolean)
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      const query = [...[{ keyCode: 'viewId', key: 'viewId', value: args.selected?.viewId, ope: '==', predicate: ";" }], ...[]].filter(x => !isNullOrUndefined(x.value) && x.value !== '').map(x => ({
        ...x, keyCode: x.key
      })) ?? []
      api.configApi.getdataview({
        ParaJson: JSON.stringify({
          Filter: JSON.stringify(query),
          Order: 'sortorder,asc',
          PageNumber: 1,
          PageSize: 100,
          Keyword: '',
          ViewId: 'sys_table_config_views',
          StateId: 'sys_table_config_views'
        })
      }).then((res: any) => {
        const dataTable1 = {
          viewId: args.selected?.viewId,
          viewName: args.selected?.viewName,
          subSystem: args.selected?.subSystem,
          storeProcedure: args.selected?.storeProcedure,
          id: args.selected?.id,
          detail: res?.data ?? []
        }
        dataTable1?.detail?.sort((a: any, b: any) => a.sortOrder - b.sortOrder)

      }).catch(() => notificationError(`${t("getDataError")}`))
    }

    if (args.rowData) {
      setListContextHide({ list: listContext([]), type: 'HIDE' })
    }
  }
  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd,
      title: t('Add'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: renderCodeScreen()
    }
  ]

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'DB',
      data: para.db,
      setData: (a: any) => setPara({ ...para, db: a }),
      option: optionDB,
      keyCode: 'db',
      t
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Phân hệ',
      data: para.subSystem,
      setData: (a: any) => setPara({ ...para, subSystem: a }),
      option: optionSchema,
      keyCode: 'subSystem',
      t
    }
  ]

  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  return (
    <Fragment>
      <ModalComponentSetting
        handleModalOrder={() => {
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
        }}
        optionSchema={optionSchema}
        openModalOrder={openModalOrder.modalAdd}
        typeModal={typeModal}
        windowSize={windowSize}
        viewId={dataItem}
        getOption={getOption}
        useConfig={useConfig}
        checkInit={checkInit}
        setCheckInit={setCheckInit}
      />
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Quản lý dữ liệu động') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div className="table-edit" style={{ height: `${windowSize.innerHeight - 180}px` }}>
        <ExternalInterfaceExtend
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stateId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryKeyDataView={[para]}
          dataSourceFilter={[]}
          checkInit={checkInit}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          handleContextMenuClick={handleContextMenuClick}
          rowSelected={rowSelected}
          listContextHide={listContextHide}
          querySelectDefault={[{ key: 'isChild', value: 1, ope: '!=', predicate: ';' }]}
          contextMenuOpen={() => { }}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
        />
      </div>
    </Fragment>
  )
}
export default TableTargetSetup