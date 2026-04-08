import { Fragment } from 'react'
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataObject } from '@src/domain/models/IObject'
import { useTranslation } from 'react-i18next'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { getOption } from '@src/utility/stores/getOption'
import * as Icon from 'becoxy-icons'
import { Input } from 'reactstrap'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { CellChangeArgs, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { configNumber, lang, typeDecimal } from '@src/utility/Utils'
import { connectString } from '@components/es-external-interface/src/func'
import * as yup from "yup"

export interface IFPropsDetail {
  watch: UseFormWatch<IFDataObject>
  setValue: UseFormSetValue<IFDataObject>
  defaultValue: any
  typeModal: string
  optionBank: any[]
}

const TabBank = (props: IFPropsDetail) => {
  const {
    watch, setValue, defaultValue, optionBank, typeModal
  } = props
  const optionActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const { t } = useTranslation()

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
      field: 'bankId',
      headerText: `Bank`,
      editType: "selectTable",
      editSelectSettings: {
        options: optionBank,
        fieldLabel: 'label',
        fieldKey: 'value',
        columns: columnsSelectTable_Code_Name,
        menuWidth: 600
      },
      template: (props) => {
        const name = optionBank.find(x => x.key === props.rowData.bankCode)?.name
        return name ?? ''
      },
      editEnable: true,
      headerTooltip: t("Bank") as string,
      width: 400,
      minWidth: 300,
      maxWidth: 600
    },
    {
      field: 'bankBranch',
      headerText: 'BankBranch',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("BankBranch") as string,
      width: 200,
      minWidth: 200,
      maxWidth: 500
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
      headerText: 'SwiftCode',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("SwiftCode") as string,
      width: 150,
      minWidth: 150,
      maxWidth: 500
    },
    {
      field: 'accountName',
      headerText: 'owner',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("owner") as string,
      width: 200,
      minWidth: 200
    },
    {
      field: 'accountNumber',
      headerText: 'AccountNumber',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("AccountNumber") as string,
      width: 200,
      minWidth: 200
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
    const val = props.option
    const field = props.field
    if (field === 'bankId') {
      item.bankId = val?.value
      item.bankCode = val?.key
      item.name = val?.label
      item.bankName = val?.label
      item.bankShortName = val?.shortName
      item.bankSwiftCode = val?.swiftCode
    }
    if (field === "default" && item.default) {
      props?.rowsData.forEach((a) => {
        if (a.rowId !== item.rowId) {
          a.default = false
        }
      })
      setValue('listBank', props?.rowsData)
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
    setValue('listBank', _)
  }

  const formSchema = yup.object().shape({
    bankCode: yup.string().required(connectString(t, ['requestEnter', 'Bank'])),
    accountName: yup.string().required(connectString(t, ['requestEnter', 'owner'])),
    accountNumber: yup.string().required(connectString(t, ['requestEnter', 'AccountNumber']))
  })

  const toolbarBottomItems: ToolbarItem[] = [
    { key: 'ADD', label: 'Add item', position: 'Bottom', align: 'left' },
    { key: 'INSERT_AFTER', label: 'Insert item after', position: 'Bottom', align: 'left' },
    { key: 'INSERT_BEFORE', label: 'Insert item before', position: 'Bottom', align: 'left' },
    { key: 'DUPLICATE', label: 'Duplicate', position: 'Bottom', align: 'left' },
    { key: 'DELETE', label: 'Delete all item', position: 'Bottom', align: 'left' }
  ]
  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setValue("listBank", item?.rows ?? [])
    }
  }
  return (
    <Fragment>
      <GridComponent
        key={'SaleContractProductDetail'}
        dataSource={watch("listBank")}
        editAble={typeModal !== 'View'}
        lang={lang}
        showToolbar={false}
        onDataChange={dataSourceChange}
        defaultValue={defaultValue}
        columns={headerColumns ?? []}
        onCellChange={onCellChange}
        toolbarItems={toolbarBottomItems}
        commandClick={commandClick}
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
    </Fragment>
  )
}

export default TabBank
