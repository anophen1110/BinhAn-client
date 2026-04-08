// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { Modal, ModalBody, Button, Form, Input } from 'reactstrap'
import { configNumber, isObjEmpty, typeDecimal } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import * as Icon from 'becoxy-icons'
import { IContext, VendorContext } from './useContext'
// import { useObject} from './hooks'
import { useObject } from '../object/hook'
import * as yup from "yup"
import { IFDataObjectAddress } from '@src/domain/models/IObjectAddress'
import { useForm } from 'react-hook-form'
import { notificationError, notificationSuccess } from 'react-table-edit'
import { useStateProvince } from '../catalog/state-province/hooks'
import { useDistrict } from '../catalog/district/hooks'
import { useCountry } from '../catalog/countries/hooks'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { CellChangeArgs, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { getOption } from '@src/utility/stores/getOption'
import { HelpEventOpen } from '@esvndev/es-template-help'
import { userSubject } from '@src/configs/acl/ability'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { messageBoxError } from '@components/notifications'
import { connectString } from '@src/utility/context/map-object'
import { emailRegExp, phoneRegNormal } from '@src/utility/Common'

const ModalAddressComponent = () => {
  const { t } = useTranslation()
  const { checkInitAddress, getObjectByIdApi } = useObject()

  // ** Props
  const {
    openModal, handleModal, dataSet, setDataSet, windowSize,
    objectAddressData,
    setObjectAddressData, typeModal,
    objectId,
    objectName,
    setObjectId
  } = useContext<IContext>(VendorContext)
  const defaultValues: IFDataObjectAddress = {
    name: dataSet.modal?.name,
    country: dataSet.modal?.country,
    address: '',
    phone: '',
    email: '',
    status: 1,
    shippingDefault: false,
    billingDefault: false,
    optionProvince: []
  }

  const formSchema = yup.object().shape({
    country: yup
      .string()
      .required(connectString(t, ['requestEnter', 'Country'])),
    province: yup.string().nullable().notRequired().when(['country'], {
      is: (country: string) => country === 'Việt Nam',
      then: yup.string()
        .required(connectString(t, ['requestEnter', 'Province']))
    }),
    ward: yup.string().nullable().notRequired().when(['country'], {
      is: (country: string) => country === 'Việt Nam',
      then: yup.string()
        .required(connectString(t, ['requestEnter', 'Ward']))
    }),
    address: yup.string().nullable().notRequired().when(['country'], {
      is: (country: string) => country === 'Việt Nam',
      then: yup.string()
        .required(connectString(t, ['requestEnter', 'Address']))
    }),
    email: yup.string().nullable().email(connectString(t, ['Email', 'malformed'])),
    phone: yup.string().nullable().matches(phoneRegNormal, connectString(t, ['Phone', 'malformed']))
  })

  const {
    handleSubmit
  } = useForm<IFDataObjectAddress>({
    mode: 'onChange',
    defaultValues
  })

  const { updateObjectAddressApi } = useObject()
  const { getListStateProvinceApi } = useStateProvince()
  const { getListDistrictApi } = useDistrict()
  const { getListCountryApi } = useCountry()

  const optionActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const [optionProvince, setOptionProvince] = useState<any[]>([])
  const [optionCountry, setOptionCountry] = useState<any[]>([])
  const [optionDistrict, setOptionDistrict] = useState<any[]>([])
  const stageId = `${userSubject.Vendor}_${"Address"}`

  const [commandDataExpense, setCommandDataExpense] = useState<any>({})
  useEffect(() => {
    if (openModal.modalAddress && optionCountry.length > 0) {
      const render = async () => {
        const r: any[] = objectAddressData?.map((address: any) => {
          const map_render = async () => {
            let p: any[] = []
            let d: any[] = []
            const idCountry = optionCountry.find((item: any) => item.label === address.country)?.id
            if (idCountry) {
              if (!optionProvince.some(a => a?.countryId === idCountry)) {
                const provinces = await getListStateProvinceApi({ $country: idCountry, $status: 1 }).unwrap()
                  .then((rs: any) => {
                    return rs ?? []
                  }).catch(() => {
                    return []
                  })
                setOptionProvince((old: any[]) => ([...old, ...(provinces ?? [])]))
                p = [...(provinces ?? [])]
              }
            }
            const idProvince = p.find((item: any) => item.label === address.province && item?.countryId === idCountry)?.value
            if (!optionDistrict.some(a => a?.stateProvinceId === idProvince)) {
              const districts = await getListDistrictApi({ $stateProvince: idProvince, $status: 1 }).unwrap()
                .then((rs: any) => {
                  return rs ?? []
                }).catch(() => {
                  return []
                })
              d = [...(districts ?? [])]
              setOptionDistrict((old: any[]) => ([...old, ...(districts ?? [])]))
            }
            const idDistricts = d.find((item: any) => item.label === address.district && item?.stateProvinceId === idProvince)?.value

            return { idCountry, idProvince, idDistricts }
          }
          map_render().then(a => {
            address.countryId = a.idCountry
            address.stateProvinceId = a.idProvince
            address.districtId = a.idDistricts
          })
          return address
        })
        return r ?? []
      }
      render().then(r => {
        setObjectAddressData(r)
      }
      )
    }
  }, [openModal.modalAddress, optionCountry])
  const commandList: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]

  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      width: 50,
      fixedType: 'left'
    },
    {
      field: 'name',
      headerText: `Recipient's name`,
      editType: "text",
      editEnable: typeModal !== 'View',
      width: 300,
      minWidth: 300,
      maxWidth: 450
    },
    {
      field: 'country',
      headerText: 'Locale',
      editType: 'select',
      editEnable: typeModal !== 'View',
      editSelectSettings: {
        fieldKey: 'label',
        options: optionCountry
      },
      headerTooltip: t("Locale") as string,
      width: 180,
      minWidth: 180,
      maxWidth: 250
    },
    {
      field: 'province',
      headerText: 'province',
      editType: (rowData: any) => {
        const countryId = optionCountry.find(a => a.label === rowData.country)?.id
        return (optionProvince ?? []).filter((a: any) => a.countryId === countryId).length > 0 ? 'select' : 'text'
      },
      editEnable: typeModal !== 'View',
      editSelectSettings: {
        fieldValue: 'label',
        fieldKey: 'label',
        fieldLabel: 'label',
        options: optionProvince,
        validateOption: (rowData: any) => {
          const countryId = optionCountry.find(a => a.label === rowData.country)?.id
          return (optionProvince ?? []).filter((a: any) => a.countryId === countryId)

        }
      },
      template: (val: any) => {
        return val.rowData.province
      },
      width: 180,
      minWidth: 180,
      maxWidth: 250
    },
    {
      field: 'ward',
      headerText: 'ward',
      editType: (rowData: any) => {
        const countryId = optionCountry.find(a => a.label === rowData.country)?.id
        const provinceId = (optionProvince ?? []).find((a: any) => a.countryId === countryId && a.label === rowData.province)?.value
        return (optionDistrict ?? []).filter((a: any) => a.stateProvinceId === provinceId).length > 0 ? 'select' : 'text'
      },
      editEnable: typeModal !== 'View',
      editSelectSettings: {
        fieldValue: 'label',
        fieldKey: 'label',
        fieldLabel: 'label',
        options: optionDistrict,
        validateOption: (rowData: any) => {
          const countryId = optionCountry.find(a => a.label === rowData.country)?.id
          const provinceId = (optionProvince ?? []).find((a: any) => a.countryId === countryId && a.label === rowData.province)?.value
          return (optionDistrict ?? []).filter((a: any) => a.stateProvinceId === provinceId)
        }
      },
      template: (val: any) => {
        return val.rowData.ward
      },
      width: 180,
      minWidth: 180,
      maxWidth: 250
    },
    {
      field: 'address',
      headerText: 'Address',
      editType: 'text',
      editEnable: typeModal !== 'View',
      width: 200,
      minWidth: 200,
      maxWidth: 500
    },
    {
      field: 'phone',
      headerText: 'Phone',
      editType: 'text',
      editEnable: typeModal !== 'View',
      width: 150,
      minWidth: 150
    },
    {
      field: 'email',
      headerText: 'Email',
      editType: 'text',
      editEnable: typeModal !== 'View',
      width: 200,
      minWidth: 200
    },
    {
      field: 'shippingDefault',
      headerText: 'DeliveryAddress',
      type: 'checkbox',
      editType: 'checkbox',
      textAlign: "center",
      fixedType: 'right',
      editEnable: typeModal !== 'View',
      template: (item) => {
        return <Input
          className='form-check-input'
          type='checkbox'
          disabled={true}
          checked={item.rowData.shippingDefault}
          value={item.rowData.shippingDefault}
        />
      },
      headerTooltip: t("DeliveryAddress") as string,
      width: 120,
      minWidth: 120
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
      field: 'billingDefault',
      headerText: 'BillingDefault',
      type: 'checkbox',
      editType: 'checkbox',
      textAlign: "center",
      fixedType: 'right',
      editEnable: typeModal !== 'View',
      template: (item) => {
        return <Input
          className='form-check-input'
          type='checkbox'
          disabled={true}
          checked={item.rowData.billingDefault}
          value={item.rowData.billingDefault}
        />
      },
      headerTooltip: t("BillingDefault") as string,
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
    if (!isObjEmpty(data) && (openModal.modalAddress === true)) {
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
    if (openModal.modalAddress === true) {
      getObjectByIdApi(dataSet.modal?.id).unwrap()
        .then((rs: any) => {
          if (rs) {
            renderData(rs)
          }
        })
    }
  }, [checkInitAddress])

  const handleModalOpened = () => {
    getListCountryApi({ $status: 1 })
      .unwrap()
      .then((rs: any) => {
        const newrs = rs.map((a: any) => ({ ...a, code: a?.key, id: a?.value }))
        setOptionCountry(newrs)
      }).catch(() => notificationError(t('GetFail')))
    renderData(dataSet.modal)
  }
  const handleModalClosed = () => {
    setObjectId('')
    setDataSet((old: any) => ({ ...old, modal: {} }))
  }

  const handleCancel = () => {
    handleModal('modalAddress')
  }
  const onSubmit = () => {
    for (let i: number = 0; i < (objectAddressData ?? []).length; i++) {
      const rowIndex = (i + 1).toString()
      const row: IFDataObjectAddress = (objectAddressData ?? [])[i]
      if (isStringNullOrEmpty(row?.name)) {
        messageBoxError(t, connectString(t, ['Row', rowIndex, 'requestEnter', 'Name']))
        return
      } else {
        if (isStringNullOrEmpty(row?.country)) {
          messageBoxError(t, connectString(t, ['Row', rowIndex, 'requestEnter', 'Country']))
          return
        } else {
          if (row?.country === 'Việt Nam' && (isStringNullOrEmpty(row?.province) || isStringNullOrEmpty(row?.ward) || isStringNullOrEmpty(row?.address))) {
            messageBoxError(t, connectString(t, ['Row', rowIndex, 'requestEnter', 'full address']))
            return
          }
        }

        if (!isStringNullOrEmpty(row?.email) && !emailRegExp.test(row?.email ?? '')) {
          messageBoxError(t, connectString(t, ['Row', rowIndex, 'Email', 'malformed']))
          return
        }
      }
    }
    updateObjectAddressApi({
      objectId,
      listAddress: objectAddressData
    }).unwrap().then((rs) => {
      if (rs.errors.length === 0) {
        handleCancel()
        notificationSuccess(t('editSuccess'))
      } else {
        notificationError(t('editFails'))
      }
    })
  }
  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const item = props.rowData
    const val = props.option
    const valcheck = props.value
    const field = props.field
    if (field === 'country') {
      item.countryId = val.id
      if (!(optionProvince ?? []).some((a: any) => a.countryId === val.id)) {
        getListStateProvinceApi({ $country: val.value, $status: 1 }).unwrap()
          .then((rs: any) => {
            setOptionProvince((old: any[]) => ([...old, ...(rs ?? [])]))
          }).catch(() => { })
      }
    }
    if (field === 'province') {
      item.stateProvinceId = val.value
      if (!(optionDistrict ?? []).some((a: any) => a.stateProvinceId === val.value)) {
        getListDistrictApi({ $stateProvince: val.value, $status: 1 }).unwrap()
          .then((rs: any) => {
            setOptionDistrict((old: any[]) => ([...old, ...(rs ?? [])]))
          }).catch(() => { })
      }
    }
    if (field === "shippingDefault" && valcheck) {
      props?.rowsData.forEach((address, index: number) => {
        if (address.rowId !== item.rowId) {
          address.shippingDefault = false
        }
        handleCallback(address, index)
      })
    }
    if (field === "billingDefault" && valcheck) {
      props?.rowsData.forEach((address, index: number) => {
        if (address.rowId !== item.rowId) {
          address.billingDefault = false
        }
        handleCallback(address, index)
      })
    }
    handleCallback(props.rowData, props.indexRow)
  }
  const dataSourceChange = (props: any) => {
    console.log("prop", props)
    const parentName = props[0]?.name || ''
    const newData = props.map((item: any) => {
      // Row mới add thường chưa có name hoặc name rỗng
      if (!item.name) {
        return {
          ...item,
          name: parentName
        }
      }
      return item
    })

    setObjectAddressData(newData)
  }
  useEffect(() => {
    if (commandDataExpense.id === 'DELETE') {
      setObjectAddressData((prev: any) => prev.filter((item: any) => item.id !== commandDataExpense.rowData.id))
    }
  }, [commandDataExpense])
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
    <Modal
      isOpen={openModal.modalAddress}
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
              {`${t('ManagementAddress')} ${" "} ${objectName}`}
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
              dataSource={objectAddressData}
              defaultValue={defaultValues}
              onCellChange={onCellChange}
              editAble={true}
              toolbarItems={toolbarBottomItems}
              showToolbar={false}
              onDataChange={dataSourceChange}
              columns={headerColumns ?? []}
              commandClick={setCommandDataExpense}
              allowResizing
              validate={formSchema}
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

export default ModalAddressComponent