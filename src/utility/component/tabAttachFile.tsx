import { Dispatch, Fragment, SetStateAction } from 'react'
import FileUpload from '@components/file-upload'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { useTranslation } from 'react-i18next'
import initAbility from '@src/configs/acl/initialAbility'
import { ISubjects, userAction } from '@src/configs/acl/ability'
import { downloadFile, typeDecimal } from '@src/utility/Utils'
import { BeEditTable, IBeColumnTable, ICellChangeProps, ICommandSettings, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { Download, Trash2 } from 'becoxy-icons'
import { notificationError } from '@components/notifications'

interface Iprop {
  id: string,
  typeModal: string,
  listFile: any[],
  setListFile: Dispatch<SetStateAction<any[]>>,
  editApi: any,
  userSubject: ISubjects
}

const sizeTemplate = (props: any) => {
  const size = props.rowData.size / (1024 ** 2)
  return (
    <Fragment>
      {size.toFixed(2)}MB
    </Fragment>
  )
}
const TabAttachFile = (props: Iprop) => {
  const { t } = useTranslation()

  const {
    id,
    typeModal,
    listFile,
    setListFile,
    editApi,
    userSubject
  } = props

  const defaultValue: IFileResponse = {
    id: '',
    name: '',
    path: '',
    size: 0,
    status: false,
    title: '',
    type: '',
    virtualPath: ''
  }

  const commandList: any = [
    { id: 'DOWNLOAD', title: t('Download'), icon: <Download fontSize={16} />, tooltip: t("Download") },
    initAbility.can(userAction.DELETE, userSubject) && { id: 'DELETE', title: t('Download'), icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }
  ].filter(Boolean)


  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

  const headerColumns: IBeColumnTable[] = [
    {
      field: 'title',
      editType: 'text',
      editEnable: true,
      headerText: 'Title',
      width: 200
    },
    {
      field: 'name',
      headerText: 'File name',
      visible: true,
      width: 200
    },
    {
      field: 'size',
      headerText: 'Size',
      width: 100,
      template: sizeTemplate
    },
    {
      field: 'command',
      visible: true,
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      textAlign: 'center',
      fixedType: 'right',
      commandItems: commandList
    }
  ]

  const submit = (data: any) => {
    if (typeModal === 'View') {
      const obj = {
        id,
        files: data,
        isUploadFile: true
      }
      editApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.isValid === true) { } else { }
        }).catch(() => notificationError(t('Failure')))
    }
  }
  const dataSourceChange = (val: any) => {
    setListFile(val.newData)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      listFile.splice(item.index, 1)
      if (typeModal === 'View') {
        submit(listFile)
      }
    } else if (item.id === 'DOWNLOAD') {
      downloadFile(item.rowData?.path, item.rowData?.name)
    }
  }
  const onCellChange = (props: ICellChangeProps, handleCallback: any) => {
    const { rowData, indexRow, field } = props
    if (field === 'title') {
      submit(listFile)
    }
    handleCallback(rowData, indexRow)
  }

  return (
    <Fragment>
      <BeEditTable
        key={'parent'}
        dataSource={listFile}
        showBottomToolbar={false}
        showTopToolbar={false}
        columns={headerColumns ?? []}
        defaultValue={defaultValue}
        gridLines={'Both'}
        dataSourceChange={dataSourceChange}
        onCellChange={onCellChange}
        commandSettings={commandSettings}
        allowTextWrap={true}
        wrapSettings={wrapSettings}
        commandClick={commandClick}
        t={t}
        format={{
          decimalSeparator: config.decimalSeparatorDisplay,
          thousandSeparator: config.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        addDisable
        editDisable
      />
      <div style={{ margin: "1rem", width: "30%" }}>
        <FileUpload
          name="file"
          labelSize=''
          isLabel={false}
          callback={(item: IFileResponse[]) => {
            setTimeout(() => {
              setListFile((e: any[]) => [...(e ?? []), ...(item ?? [])])
              submit([...(listFile ?? []), ...(item ?? [])])
            }, 100)
          }}
        />
      </div>
    </Fragment>
  )
}

export default TabAttachFile