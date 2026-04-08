// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { Modal, ModalBody, Button, Form, Input } from 'reactstrap'
import { configNumber, isObjEmpty, typeDecimal } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import * as Icon from 'becoxy-icons'
import { useTranslation } from 'react-i18next'
import * as yup from "yup"
import { IContext, VendorContext } from './useContext'
// import { useObject} from './hooks'
import { useObject } from '../object/hook'
import { useForm } from 'react-hook-form'
import { IFDataObjectBank } from '@src/domain/models/IObjectBank'
import { notificationError, notificationSuccess } from 'react-table-edit'
import { useBanks } from '../catalog/bank/hook'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { getOption } from '@src/utility/stores/getOption'
import { CellChangeArgs, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { HelpEventOpen } from '@esvndev/es-template-help'
import { userSubject } from '@src/configs/acl/ability'
import { connectString } from '@src/utility/context/map-object'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { messageBoxError } from '@components/notifications'

const ModalBankComponent = () => {
  const { t } = useTranslation()
  const { checkInitBank, getObjectByIdApi, updateObjectBankApi } = useObject()
  const { getListBoxBanksApi } = useBanks()
  const [optionBank, setOptionBank] = useState<any[]>([])
  const optionActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const stageId = `${userSubject.Vendor}_${"Bank"}`

  // ** Props
  const {
    openModal, handleModal, dataSet, setDataSet, windowSize, objectBankData, setObjectBankData, objectName, typeModal, objectId
  } = useContext<IContext>(VendorContext)
  const defaultValues: IFDataObjectBank = {
    name: '',
    bankBranch: '',
    accountName: '',
    accountNumber: '',
    status: 1,
    default: false
  }
  const formSchema = yup.object().shape({
    bankCode: yup.string().required(connectString(t, ['requestEnter', 'Bank'])),
    accountName: yup.string().required(connectString(t, ['requestEnter', 'owner'])),
    accountNumber: yup.string().required(connectString(t, ['requestEnter', 'AccountNumber']))
  })
  const {
    handleSubmit
  } = useForm<IFDataObjectBank>({
    mode: 'onChange',
    defaultValues
  })
  const commandList: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      minWidth: 50,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'bankCode',
      headerText: `Bank`,
      editType: "selectTable",
      editSelectSettings: {
        options: optionBank,
        fieldLabel: 'label',
        fieldKey: 'key',
        columns: columnsSelectTable_Code_Name
      },
      template: (props) => {
        const name = optionBank.find(x => x.key === props.rowData.bankCode)?.name
        return name ?? ''
      },
      editEnable: true,
      width: 300,
      minWidth: 300,
      maxWidth: 450,
      headerTooltip: t("Bank") as string
    },
    {
      field: 'bankBranch',
      headerText: 'BankBranch',
      editType: 'text',
      editEnable: typeModal !== 'View',
      width: 200,
      minWidth: 200,
      maxWidth: 500
    },
    {
      field: 'accountName',
      headerText: 'owner',
      editType: 'text',
      editEnable: typeModal !== 'View',
      width: 200,
      minWidth: 200,
      headerTooltip: t("owner") as string
    },
    {
      field: 'accountNumber',
      headerText: 'AccountNumber',
      editType: 'text',
      editEnable: typeModal !== 'View',
      width: 200,
      minWidth: 200,
      headerTooltip: t("AccountNumber") as string
    },
    {
      field: 'address',
      headerText: 'Address',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("Address") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 500
    },
    {
      field: 'swiftCode',
      headerText: 'Swift Code',
      editType: 'text',
      editEnable: typeModal !== 'View',
      width: 200,
      minWidth: 200
    },
    {
      field: 'status',
      headerText: 'Status',
      editType: 'select',
      editEnable: typeModal !== 'View',
      editSelectSettings: {
        options: optionActive,
        fieldLabel: 'label'
      },
      template: (props) => {
        return optionActive.find(a => a.value === props.rowData.status)?.label
      },
      textAlign: "center",
      headerTooltip: t("Status") as string,
      width: 150,
      minWidth: 150
    },
    {
      field: 'default',
      headerText: 'Default',
      type: 'checkbox',
      editType: 'checkbox',
      textAlign: "center",
      fixedType: 'right',
      editEnable: true,
      template: (item) => {
        return <Input
          className='form-check-input'
          type='checkbox'
          disabled={true}
          checked={item.rowData.default}
          value={item.rowData.default}
        />
      },
      headerTooltip: t("Default") as string,
      width: 120,
      minWidth: 120
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      fixedType: 'right',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      commandItems: commandList
    }
  ]

  const renderData = (data: any) => {
    if (!isObjEmpty(data) && (openModal.modalBank === true)) {
      // Object.entries(data).forEach(
      //   ([name, value]: any) => {
      //     if (name === 'listAddress') {
      //       const _value = value?.map((a: any) => ({ ...a, fieldId: a.id }))
      //       setDataModal((old: any) => ({ ...old, tableAddress: _value }))
      //     } else if (name === 'listContact') {
      //       const _value = value?.map((a: any) => ({ ...a, fieldId: a.id }))
      //       setDataModal((old: any) => ({ ...old, tableContact: _value }))
      //     } else if (name === 'listBank') {
      //       const _value = value?.map((a: any) => ({ ...a, fieldId: a.id }))
      //       setDataModal((old: any) => ({ ...old, tableBank: _value }))
      //     }
      //   }
      // )
    }
  }
  useEffect(() => {
    if (openModal.modalBank === true) {
      getObjectByIdApi(dataSet.modal?.id).unwrap()
        .then((rs: any) => {
          if (rs) {
            renderData(rs)
          }
        })
    }
  }, [checkInitBank])
  const handleModalOpened = () => {
    getListBoxBanksApi({ $status: 1 }).unwrap()
      .then((rs) => {
        const newOptionBanks = rs.map((bank: any) => {
          return {
            ...bank,
            name: bank.label,
            code: bank.key,
            id: bank.value,
            label: bank.shortName !== null ? `${bank.shortName} - ${bank.label}` : `${bank.label}`
          }
        })
        setOptionBank(newOptionBanks)
      }).catch(() => notificationError(t('GetFail')))
    renderData(dataSet.modal)
  }

  const handleModalClosed = () => {
    setDataSet((old: any) => ({ ...old, modal: {} }))
  }

  const handleCancel = () => {
    handleModal('modalBank')
  }
  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const item = props.rowData
    const val = props.option
    const field = props.field
    if (field === 'bankCode') {
      item.bankId = val?.value
      item.bankCode = val?.key
      item.name = val?.label
      item.bankName = val?.label
      item.bankShortName = val?.shortName
      item.bankSwiftCode = val?.swiftCode
    }
    if (field === "default" && item.default) {
      props?.rowsData.forEach((a, index) => {
        if (a.rowId !== item.rowId) {
          a.default = false
          handleCallback(a, index)
        }
      })
    }
    handleCallback(item, props.indexRow)
  }
  const dataSourceChange = (props: any) => {
    setObjectBankData(props)
  }
  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setObjectBankData(item?.rows ?? [])
    }
  }
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {<Button color='primary' className='add-todo-item me-1'>
          {t('Save')}
        </Button>}
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = () => {
    for (let i: number = 0; i < (objectBankData ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IFDataObjectBank = (objectBankData ?? [])[i]
      if (isStringNullOrEmpty(row?.bankCode)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex, 'requestEnter', 'Bank']))
        return
      }
      if (isStringNullOrEmpty(row?.accountName)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex, 'requestEnter', 'owner']))
        return
      }
      if (isStringNullOrEmpty(row?.accountNumber)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex, 'requestEnter', 'AccountNumber']))
        return
      }
    }
    updateObjectBankApi({
      objectId,
      listBank: objectBankData
    }).unwrap().then((rs) => {
      if (rs.errors.length === 0) {
        handleCancel()
        notificationSuccess(t('editSuccess'))
      } else {
        notificationError(t('editFails'))
      }
    })
  }
  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', position: 'Bottom', align: 'left' }
  ]

  const handleHelp = () => {
    const newStateId = `${stageId}_${typeModal}`
    HelpEventOpen(newStateId)
  }

  return (
    <Fragment>
      <Modal
        isOpen={openModal.modalBank}
        toggle={handleCancel}
        className='modal-dialog-centered modal-fullsize'
        contentClassName='p-0'
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop='static'
        keyboard={false}
      >

        <Form
          id='form-modal-globalzone'
          className='todo-modal'
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className='modal-header d-flex align-items-center justify-content-between mb-1'>
            <div className='d-flex align-items-center'>
              <h5 className='modal-title'>
                <Icon.Edit fontSize={17} className='me-1' />
                {`${t('ManagementBank')} ${" "} ${objectName}`}
              </h5>
            </div>
            <div className='todo-item-action d-flex align-items-center'>
              <div className="me-1 d-flex align-items-center">
                <Icon.HelpCircle fontSize={16} className="me-50" onClick={handleHelp} />
              </div>
              <Icon.X
                className='fw-normal mt-25 cursor-pointer'
                fontSize={20}
                onClick={handleCancel}
              />
            </div>
          </div>
          <Scrollbars
            autoHide
            universal
            autoHeight
            autoHeightMin={windowSize.innerHeight - 122}
            autoHeightMax={windowSize.innerHeight - 122}
          >
            <ModalBody>
              <GridComponent
                key={'SaleContractProductDetail'}
                dataSource={objectBankData}
                showToolbar={false}
                editAble={true}
                defaultValue={defaultValues}
                onDataChange={dataSourceChange}
                onCellChange={onCellChange}
                columns={headerColumns ?? []}
                toolbarItems={toolbarBottomItems}
                allowResizing
                validate={formSchema}
                t={t}
                format={{
                  decimalSeparator: configNumber.decimalSeparatorDisplay,
                  thousandSeparator: configNumber.thousandSeparatorDisplay,
                  decimalScale: typeDecimal('quantity')
                }}
                showEmptyText={false}
                commandClick={commandClick}
              />
            </ModalBody>
          </Scrollbars>
          <div
            className="d-flex justify-content-end p-1"
            style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
          >
            {renderFooterButtons()}
          </div>

        </Form>
      </Modal>
    </Fragment>
  )
}

export default ModalBankComponent