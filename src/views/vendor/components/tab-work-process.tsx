import { Fragment } from 'react'
import * as Icon from "becoxy-icons"
import { UseFormSetValue, UseFormWatch } from 'react-hook-form'
import { IFDataObject } from '@src/domain/models/IObject'
import { useTranslation } from 'react-i18next'
import { IFDataObjectWorkProcess } from '@src/domain/models/IObjectContact'
import { getOption } from '@src/utility/stores/getOption'
import { CellChangeArgs, ColumnTable, ToolbarItem } from 'es-grid-template/lib/grid-component/type'
import { GridComponent } from 'es-grid-template'
import { configNumber, lang, typeDecimal } from '@src/utility/Utils'

export interface IFPropsDetail {
  watch: UseFormWatch<IFDataObject>
  setValue: UseFormSetValue<IFDataObject>
  defaultValue: IFDataObjectWorkProcess
  typeModal: string
}

const TabWorkProcess = (props: IFPropsDetail) => {
  const {
    watch, setValue, defaultValue, typeModal
  } = props
  const { t } = useTranslation()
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
      field: 'title',
      headerText: 'Title',
      editType: "text",
      editEnable: true,
      headerTooltip: t("Title") as string,
      width: 200,
      minWidth: 200,
      maxWidth: 450
    },
    {
      field: 'description',
      headerText: 'Content',
      editType: 'text',
      editEnable: true,
      headerTooltip: t("Content") as string,
      width: 400,
      minWidth: 400
    },
    {
      field: 'status',
      headerText: 'Status',
      editType: 'select',
      textAlign: 'center',
      editEnable: true,
      editSelectSettings: {
        options: optionActive,
        fieldLabel: 'label'
      },
      template: (props) => {
        return optionActive.find(a => a.value === props.rowData.status)?.label
      },
      headerTooltip: t("Status") as string,
      width: 150,
      minWidth: 150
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
    handleCallback(props.rowData, props.indexRow)
  }

  const dataSourceChange = (props: any) => {
    setValue('listWorkProcess', props)
  }

  // const formSchema = yup.object().shape({
  //   title: yup.string()
  //     .required(connectString(t, ['requestEnter', 'Title']))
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
      setValue("listWorkProcess", item?.rows ?? [])
    }
  }

  return (
    <Fragment>
      <GridComponent
        key={'SaleContractProductDetail'}
        dataSource={watch("listWorkProcess")}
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

export default TabWorkProcess
