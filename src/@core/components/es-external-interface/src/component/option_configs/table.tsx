import React, { Fragment, useContext, useEffect, useState } from "react"
import { useTranslation } from 'react-i18next'
import { OptionConfigsContext } from "./useContext"
import Swal from 'sweetalert2'
import { canContextMenuItems } from "./contextMenu"
import withReactContent from "sweetalert2-react-content"
import ModalComponent from "./modal/modal"
import api from "../../ultility/api"
import { IButtonToolbar, IToolbarTemplate } from "../../ultility/Export"
import { ToolbarTemplate } from "../ToolbarTemplate"
import { HeaderExternalInterface } from "../Header"
import { ExternalInterface } from "../ExternalInterface"
import { localeLanguage } from "../ExternalInterface/func"
import { notificationError, notificationSuccess } from "../../libs/notifications"
import { loginId, renderCodeScreen } from "../../func"

interface II {
  userAction:any
  CanPer: any
}
const TableTargetSetup = (props: II) => {
  const {userAction, CanPer} = props
  const { t } = useTranslation()
  const [optionSchema, setOptionSchema] = useState<any[]>([])
  const [checkInit, setCheckInit] = useState<number>(1)
  const MySwal = withReactContent(Swal)
  const { windowSize, openModalOrder, setTypeModal, handleModalOrder, setDataRoot } = useContext(OptionConfigsContext)
  const stateId = 'sys_option_configs'
  const [para, setPara] = useState({
    subSystem: null
  })

  const handleAdd = () => {
    handleModalOrder('modalAdd', openModalOrder.modalAdd)
    setTypeModal('Add')
  }
  useEffect(() => {
    api.configApi.getSystemOption({ stateId: 'getSchema' })
      .then((rs: any) => {
        setOptionSchema(JSON.parse(rs?.[0]?.text ?? '[]'))
      }
      )
  }, [])

  const handleContextMenuClick = (args: any) => {
    if (args.rowInfo?.rowData) {
      const dataTable = {
        stateId: args.rowInfo?.rowData.stateId,
        title: args.rowInfo?.rowData.title,
        name: args.rowInfo?.rowData.name,
        value: args.rowInfo?.rowData.value,
        subSystem: args.rowInfo?.rowData.subSystem,
        id: args.rowInfo?.rowData.id
      }
      setDataRoot(dataTable)
      if (args.item.id === 'VIEW') {
        if (setTypeModal) {
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
          setTypeModal('View')
        }
      } else if (args.item.id === 'EDIT') {
        if (setTypeModal) {
          handleModalOrder('modalAdd', openModalOrder.modalAdd)
          setTypeModal('Edit')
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
            const listdata = { id: args.rowInfo?.rowData.id, createdBy: loginId }
            setCheckInit(0)
            api.configApi.optionconfigAddEditDelete({
              Action: 'Delete',
              JData: JSON.stringify(listdata)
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
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Quản lý dữ liệu option') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <ModalComponent optionSchema={optionSchema} checkInit={checkInit} setCheckInit={setCheckInit} />

      <div className="table-edit">
        <ExternalInterface
          localeLanguage={localeLanguage}
          stateId={stateId}
          height={windowSize.innerHeight - 180}
          viewIdTable={stateId}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          dataSourceFilter={[]}
          queryKeyDataView={[para]}
          checkInit={checkInit}
          handleContextMenuClick={handleContextMenuClick}
          querySelectDefault={[]}
          contextMenuOpen={() => { }}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          initAbility={undefined}
        />
      </div>
    </Fragment>
  )
}

export default TableTargetSetup