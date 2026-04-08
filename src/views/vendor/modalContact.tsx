// ** React Imports
import { Fragment, useContext, useEffect } from 'react'
import { Modal, ModalBody, Button, Form, Input } from 'reactstrap'
import { configNumber, isObjEmpty, typeDecimal } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import * as Icon from 'becoxy-icons'
import { useTranslation } from 'react-i18next'
import { IContext, VendorContext } from './useContext'
import * as yup from "yup"
import { useObject } from '../object/hook'
import { notificationError, notificationSuccess } from 'react-table-edit'
import { useForm } from 'react-hook-form'
import { IFDataObjectContact } from '@src/domain/models/IObjectContact'
import { connectString } from '@src/utility/context/map-object'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { getOption } from '@src/utility/stores/getOption'
import { CellChangeArgs, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { HelpEventOpen } from '@esvndev/es-template-help'
import { userSubject } from '@src/configs/acl/ability'
import { emailRegExp, phoneRegNormal } from '@src/utility/Common'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { messageBoxError } from '@components/notifications'

const ModalContactComponent = () => {
  const { t } = useTranslation()
  const { checkInitContact, getObjectByIdApi } = useObject()
  // ** Props
  const {
    openModal, handleModal, dataSet, setDataSet, windowSize,
    setObjectContactData, typeModal, objectContactData, objectId, objectName
  } = useContext<IContext>(VendorContext)

  const formChema = yup.object().shape({
    name: yup
      .string()
      .required(connectString(t, ['requestEnter', 'StaffName'])),
    email: yup.string().nullable().email(connectString(t, ['Email', 'malformed'])),
    phone: yup.string().nullable().matches(phoneRegNormal, connectString(t, ['Phone', 'malformed']))
  })
  const { updateObjectContactApi } = useObject()


  const defaultValues: IFDataObjectContact = {
    name: '',
    address: '',
    facebook: '',
    phone: '',
    default: false,
    status: 1
  }

  const {
    handleSubmit
  } = useForm<IFDataObjectContact>({
    mode: 'onChange',
    defaultValues
  })
  const optionGender = getOption({ name: 'GIOI_TINH' })
  const optionActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  const stageId = `${userSubject.Vendor}_${"Contact"}`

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
      field: 'name',
      headerText: 'StaffName',
      editType: "text",
      editEnable: true,
      headerTooltip: t("StaffName") as string,
      width: 300,
      minWidth: 300,
      maxWidth: 600
    },
    {
      field: 'department',
      headerText: 'Departments',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("Departments") as string,
      width: 200,
      minWidth: 200,
      maxWidth: 500
    },
    // {
    //   field: 'jobTitle',
    //   headerText: 'JobTitle',
    //   editType: 'text',
    //   editEnable: true,
    //   headerTooltip: t("JobTitle") as string,
    //   width: 150,
    //   minWidth: 150
    // },
    {
      field: 'phone',
      headerText: 'Phone',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("Phone") as string,
      width: 150,
      minWidth: 150
    },
    {
      field: 'email',
      headerText: 'Email',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("Email") as string,
      width: 200,
      minWidth: 200
    },
    {
      field: 'gender',
      headerText: 'Gender',
      editType: 'select',
      editSelectSettings: {
        options: optionGender,
        fieldLabel: 'label'
      },
      template: (props) => {
        return optionGender.find(a => a.value === props.rowData.gender)?.label
      },
      textAlign: "center",
      editEnable: true,
      headerTooltip: t("Gender") as string,
      width: 120,
      minWidth: 120
    },
    {
      field: 'facebook',
      headerText: 'Note',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("Note") as string,
      width: 250,
      minWidth: 100,
      maxWidth: 500
    },
    {
      field: 'status',
      headerText: 'Status',
      editType: 'select',
      editEnable: true,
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
      visible: typeModal !== 'View',
      textAlign: "center",
      fixedType: 'right',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      commandItems
    }
  ]
  const onSubmit = () => {
    for (let i: number = 0; i < (objectContactData ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IFDataObjectContact = (objectContactData ?? [])[i]
      if (isStringNullOrEmpty(row?.name)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex, 'requestEnter', 'Name']))
        return
      }
      if (!isStringNullOrEmpty(row?.email) && !emailRegExp.test(row?.email ?? '')) {
        messageBoxError(t, connectString(t, ['Row', rowIndex, 'Email', 'malformed']))
        return
      }
      if (!isStringNullOrEmpty(row?.phone) && !phoneRegNormal.test(row?.phone ?? '')) {
        messageBoxError(t, connectString(t, ['Row', rowIndex, 'Phone', 'malformed']))
        return
      }
    }
    updateObjectContactApi({
      objectId,
      listContact: objectContactData
    }).unwrap().then((rs) => {
      if (rs.errors.length === 0) {
        handleCancel()
        notificationSuccess(t('editSuccess'))
      } else {
        notificationError(t('editFails'))
      }
    })
  }
  const renderData = (data: any) => {
    if (!isObjEmpty(data) && (openModal.modalContact === true)) {
      // Object.entries(data).forEach(
      //   ([name, value]: any) => {
      //     if (name === 'listAddress') {
      //       const _value = value?.map((a: any) => ({ ...a, fieldId: a.id }))
      //       setDataModal((old: any) => ({ ...old, tableAddress: _value }))
      //     } else if (name === 'listContact') {
      //       const _value = value?.map((a: any) => ({ ...a, fieldId: a.id }))
      //       setDataModal((old: any) => ({ ...old, tableContact: _value }))
      //     }
      //   }
      // )
    }
  }
  useEffect(() => {
    if (openModal.modalContact === true) {
      getObjectByIdApi(dataSet.modal?.id).unwrap()
        .then((rs: any) => {
          if (rs) {
            renderData(rs)
          }
        })
    }
  }, [checkInitContact])
  const handleModalOpened = () => {
    renderData(dataSet.modal)
  }

  const handleModalClosed = () => {
    setDataSet((old: any) => ({ ...old, modal: {} }))
  }

  const handleCancel = () => {
    handleModal('modalContact')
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
  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const item = props.rowData
    const val = props.value
    const field = props.field
    if (field === "default" && val) {
      props?.rowsData.forEach((address, index: number) => {
        if (address.rowId !== item.rowId) {
          address.default = false
        }
        handleCallback(address, index)
      })
    }
    handleCallback(item, props.indexRow)
  }
  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', title: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', title: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', title: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', title: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', title: 'Delete all item', position: 'Bottom', align: 'left' }
  ]
  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setObjectContactData(item?.rows ?? [])
    }
  }
  const dataSourceChange = (props: any) => {
    setObjectContactData(props)
  }

  const handleHelp = () => {
    const newStateId = `${stageId}_${typeModal}`
    HelpEventOpen(newStateId)
  }

  return (
    <Modal
      isOpen={openModal.modalContact}
      toggle={handleCancel}
      className='modal-dialog-centered modal-fullsize'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop='static'
      keyboard={false}
    >

      <Form
        id='form-modal-purchaseRequest'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className='modal-header d-flex align-items-center justify-content-between mb-1'>
          <div className='d-flex align-items-center'>
            <h5 className='modal-title'>
              <Icon.Edit fontSize={17} className='me-1' />
              {`${t('ManagementContact')} ${" "} ${objectName}`}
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
              dataSource={objectContactData}
              editAble={typeModal !== 'View'}
              showToolbar={false}
              onDataChange={dataSourceChange}
              defaultValue={defaultValues}
              columns={headerColumns ?? []}
              onCellChange={onCellChange}
              toolbarItems={toolbarBottomItems}
              commandClick={commandClick}
              allowResizing
              validate={formChema}
              t={t}
              format={{
                decimalSeparator: configNumber.decimalSeparatorDisplay,
                thousandSeparator: configNumber.thousandSeparatorDisplay,
                decimalScale: typeDecimal('quantity')
              }}
              showEmptyText={false}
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
  )
}

export default ModalContactComponent