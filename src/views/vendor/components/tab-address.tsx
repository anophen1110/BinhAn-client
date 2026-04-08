import { Fragment, useEffect, useState } from 'react'
import { IFDataObjectAddress } from '@src/domain/models/IObjectAddress'
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataObject } from '@src/domain/models/IObject'
import { useTranslation } from 'react-i18next'
import { useStateProvince } from '@src/views/catalog/state-province/hooks'
import { useDistrict } from '@src/views/catalog/district/hooks'
import * as Icon from 'becoxy-icons'
import { Input } from 'reactstrap'
import { getOption } from '@src/utility/stores/getOption'
import { GridComponent } from 'es-grid-template'
import { configNumber, lang, typeDecimal } from '@src/utility/Utils'
import { CellChangeArgs, ColumnTable, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { connectString } from '@src/utility/context/map-object'
import * as yup from "yup"
import { phoneRegNormal } from '@src/utility/Common'

export interface IFPropsDetail {
  optionCountry: any[]
  watch: UseFormWatch<IFDataObject>
  setValue: UseFormSetValue<IFDataObject>
  defaultValue: IFDataObjectAddress
  typeModal?: any
  openModal: any
  dataItem: any
}

const TabAddress = (props: IFPropsDetail) => {
  const {
    optionCountry, watch, setValue, defaultValue, typeModal, openModal, dataItem
  } = props

  const { t } = useTranslation()
  const { getListStateProvinceApi } = useStateProvince()
  const { getListDistrictApi } = useDistrict()

  const [optionProvince, setOptionProvince] = useState<any[]>([])
  const [optionDistrict, setOptionDistrict] = useState<any[]>([])

  const optionActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]
  useEffect(() => {
    if (openModal && optionCountry.length > 0) {
      const render = async () => {
        const r: any[] = dataItem.listAddress?.map((address: any) => {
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
        setValue('listAddress', r)
      }
      )
    } else {
      getListStateProvinceApi({ $country: watch('country'), $status: 1 }).unwrap()
        .then((rs: any) => {
          setOptionProvince(rs ?? [])
        }).catch(() => {
          return []
        })
    }
  }, [openModal, optionCountry])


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
      headerText: 'Name',
      editType: "text",
      editEnable: true,
      headerTooltip: t("Name") as string,
      width: 300,
      minWidth: 300,
      maxWidth: 600,
      fixedType: 'left'
    },
    {
      field: 'country',
      headerText: 'Locale',
      editType: 'select',
      editEnable: true,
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
      headerText: 'Province',
      editType: (rowData: any) => {
        if (rowData?.optionProvince?.length > 0) {
          return 'select'
        }
        const countryId = optionCountry.find(a => a.label === rowData.country)?.id
        return (optionProvince ?? []).filter((a: any) => a.countryId === countryId).length > 0 ? 'select' : 'text'
      },
      editEnable: true,
      editSelectSettings: {
        fieldValue: 'label',
        fieldKey: 'label',
        fieldLabel: 'label',
        options: (rowData: any) => {
          return rowData?.optionProvince?.length > 0 ? rowData.optionProvince : optionProvince
        },
        validateOption: (rowData: any) => {
          if (rowData?.optionProvince?.length > 0) {
            return rowData.optionProvince
          }
          const countryId = optionCountry.find(a => a.label === rowData.country)?.id
          return (optionProvince ?? []).filter((a: any) => a.countryId === countryId)
        }
      },
      headerTooltip: t("Province") as string,
      width: 180,
      minWidth: 180,
      maxWidth: 250
    },
    {
      field: 'ward',
      headerText: 'Ward',
      editType: (rowData: any) => {
        if (rowData?.optionDistrict?.length > 0) {
          return 'select'
        }
        const countryId = optionCountry.find(a => a.label === rowData.country)?.id
        const provinceId = (optionProvince ?? []).find((a: any) => a.countryId === countryId && a.label === rowData.province)?.value
        return (optionDistrict ?? []).filter((a: any) => a.stateProvinceId === provinceId).length > 0 ? 'select' : 'text'
      },
      editEnable: true,
      editSelectSettings: {
        fieldValue: 'label',
        fieldKey: 'label',
        fieldLabel: 'label',
        options: (rowData: any) => {
          return rowData?.optionDistrict?.length > 0 ? rowData.optionDistrict : optionDistrict
        },
        validateOption: (rowData: any) => {
          if (rowData?.optionDistrict?.length > 0) {
            return rowData.optionDistrict
          }
          const countryId = optionCountry.find(a => a.label === rowData.country)?.id
          const provinceId = (optionProvince ?? []).find((a: any) => a.countryId === countryId && a.label === rowData.province)?.value
          return (optionDistrict ?? []).filter((a: any) => a.stateProvinceId === provinceId)
        }
      },
      headerTooltip: t("Ward") as string,
      width: 180,
      minWidth: 180,
      maxWidth: 250
    },
    {
      field: 'address',
      headerText: 'Address',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("Address") as string,
      width: 200,
      minWidth: 200,
      maxWidth: 500
    },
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
      field: 'shippingDefault',
      headerText: 'DeliveryAddress',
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
      field: 'billingDefault',
      headerText: 'BillingDefault',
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
      visible: typeModal !== 'View',
      textAlign: "center",
      fixedType: 'right',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      commandItems
    }
  ]

  const onCellChange = async (props: CellChangeArgs<any>, handleCallback: any) => {
    const item = props.rowData
    const val = props.option
    const valcheck = props.value
    const field = props.field
    if (field === 'country') {
      item.countryId = val.id
      if (!(optionProvince ?? []).some((a: any) => a.countryId === val.id)) {
        const rs = await getListStateProvinceApi({ $country: val.value, $status: 1 }).unwrap()
          .then((x) => {
            return x ?? []
          }).catch(() => {
            return []
          })

        setOptionProvince((old: any[]) => ([...old, ...(rs ?? [])]))
        item.optionProvince = rs ?? []
      }
    }
    if (field === 'province') {
      item.stateProvinceId = val.value
      if (!(optionDistrict ?? []).some((a: any) => a.stateProvinceId === val.value)) {
        const rs = await getListDistrictApi({ $stateProvince: val.value, $status: 1 }).unwrap()
          .then((x: any) => {
            return x ?? []
          }).catch(() => {
            return []
          })
        setOptionDistrict((old: any[]) => ([...old, ...(rs ?? [])]))
        item.optionDistrict = rs ?? []
      }
    }
    if (field === "shippingDefault" && valcheck) {
      props?.rowsData.forEach((address) => {
        if (address.rowId !== item.rowId) {
          address.shippingDefault = false
        }
      })
      setValue('listAddress', props?.rowsData)
    }
    if (field === "billingDefault" && valcheck) {
      props?.rowsData.forEach((address) => {
        if (address.rowId !== item.rowId) {
          address.billingDefault = false
        }
      })
      setValue('listAddress', props?.rowsData)
    }
    handleCallback(props.rowData, props.indexRow)
  }

  const dataSourceChange = (props: any) => {
    let finded_billingDefault = false
    let finded_shippingDefault = false
    const _ = props.map((a:any) => {
      if (a.billingDefault && !finded_billingDefault) {
        finded_billingDefault = true
      } else if (a.billingDefault && finded_billingDefault) {
        a.billingDefault = false
      }
      if (a.shippingDefault && !finded_shippingDefault) {
        finded_shippingDefault = true
      } else if (a.shippingDefault && finded_shippingDefault) {
        a.shippingDefault = false
      }
      return a
    })
    setValue('listAddress', _)
  }

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', position: 'Bottom', align: 'left' }
  ]
  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue("listAddress", item?.rows ?? [])
    }
  }
  const formChema = yup.object().shape({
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

  return (
    <Fragment>
      <GridComponent
        key={'SaleContractProductDetail'}
        dataSource={watch("listAddress")}
        lang={lang}
        editAble={typeModal !== 'View'}
        showToolbar={false}
        onDataChange={dataSourceChange}
        defaultValue={defaultValue}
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
    </Fragment>
  )
}

export default TabAddress
