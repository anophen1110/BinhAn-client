import { Fragment } from 'react'
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataObject } from '@src/domain/models/IObject'
import { useTranslation } from 'react-i18next'
import { IFDataObjectContact } from '@src/domain/models/IObjectContact'
import * as Icon from 'becoxy-icons'
import { getOption } from '@src/utility/stores/getOption'
import { Input } from 'reactstrap'
import { GridComponent } from 'es-grid-template'
import { configNumber, lang, typeDecimal } from '@src/utility/Utils'
import { CellChangeArgs, ColumnTable, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import * as yup from "yup"
import { connectString } from '@src/utility/context/map-object'
import { phoneRegNormal } from '@src/utility/Common'

export interface IFPropsDetail {
  watch: UseFormWatch<IFDataObject>
  setValue: UseFormSetValue<IFDataObject>
  defaultValue: IFDataObjectContact
  typeModal: string
}

const TabContact = (props: IFPropsDetail) => {
  const {
    watch, setValue, defaultValue, typeModal
  } = props

  const { t } = useTranslation()
  const optionGender = getOption({ name: 'GIOI_TINH' })
  const optionActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const commandItems: any = [{ id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }]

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
      headerText: 'PhongBan',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("PhongBan") as string,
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
  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const item = props.rowData
    const val = props.value
    const field = props.field
    if (field === "default" && val) {
      props?.rowsData.forEach((address) => {
        if (address.rowId !== item.rowId) {
          address.default = false
        }
      })
      setValue('listContact', props?.rowsData)
    }
    handleCallback(item, props.indexRow)
  }

  const dataSourceChange = (props: any) => {
    let findedDefault = false
    const _ = props.map((a:any) => {
      if (a.default && !findedDefault) {
        findedDefault = true
      } else if (a.default && findedDefault) {
        a.default = false
      }
      return a
    })
    
    setValue('listContact', _)
  }

  // const formSchema = yup.object().shape({
  //   name: yup.string().required(connectString(t, ['requestEnter', 'Name'])),
  //   phone: yup.string().nullable().matches(phoneRegNormal, connectString(t, ['Phone', 'malformed'])),
  //   email: yup.string().nullable().email(connectString(t, ['Email', 'malformed']))
  // })

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', position: 'Bottom', align: 'left' }
  ]
  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue("listContact", item?.rows ?? [])
    }
  }
  const formChema = yup.object().shape({
    name: yup
      .string()
      .required(connectString(t, ['requestEnter', 'StaffName'])),
    email: yup.string().nullable().email(connectString(t, ['Email', 'malformed'])),
    phone: yup.string().nullable().matches(phoneRegNormal, connectString(t, ['Phone', 'malformed']))
  })
  return (
    <Fragment>
      <GridComponent
        key={'SaleContractProductDetail'}
        dataSource={watch("listContact")}
        editAble={typeModal !== 'View'}
        showToolbar={false}
        lang={lang}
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

export default TabContact
