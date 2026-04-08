import FileUpload from '@components/file-upload'
import { notificationError, notificationSuccess } from '@components/notifications'
import { ISubjects, userAction } from '@src/configs/acl/ability'
import initAbility from '@src/configs/acl/initialAbility'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { sizeTemplate } from '@src/utility/Common'
import { commandSettingsDefault, configNumber, downloadFile, typeDecimal } from '@src/utility/Utils'
import { Download, Trash2 } from 'becoxy-icons'
import { ColumnTable, GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { Dispatch, Fragment, SetStateAction } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from 'reactstrap'

interface Iprop {
  id: string,
  typeModal: string,
  listFile: any[],
  setListFile: Dispatch<SetStateAction<any[]>>,
  editApi: any,
  userSubject: ISubjects
}

const TabAttachFilePermission = (props: Iprop) => {
  const { t } = useTranslation()
  const {
    id,
    typeModal,
    listFile,
    setListFile,
    editApi,
    userSubject
  } = props

  const optionPermission = [
    { value: 0, label: t('No') },
    { value: 1, label: t('HavePermission') }
  ]

  const defaultValue: IFileResponse = {
    id: '',
    name: '',
    path: '',
    size: 0,
    status: false,
    title: '',
    type: '',
    virtualPath: '',
    havePermission: 0
  }

  const commandList: any[] = [
    { id: 'DOWNLOAD', icon: <Download fontSize={16} />, tooltip: t("Download") },
    initAbility.can(userAction.DELETE, userSubject) && typeModal !== 'View' && { id: 'DELETE', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }
  ].filter(Boolean)

  const headerColumns: ColumnTable<any>[] = [
    {
      field: '#',
      headerText: 'NO',
      textAlign: 'center',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'title',
      editType: 'text',
      editEnable: typeModal !== 'View',
      headerText: 'Title',
      width: 200
    },
    {
      field: 'name',
      headerText: 'File name',
      editEnable: typeModal !== 'View',
      visible: true,
      width: 200
    },
    {
      field: 'size',
      headerText: 'Size',
      editEnable: false,
      width: 100,
      template: sizeTemplate
    },
    {
      field: 'havePermission',
      editType: 'select',
      headerText: 'AccountingPermission',
      editSelectSettings: {
        options: optionPermission
      },
      editEnable: typeModal !== 'View',
      visible: true,
      template: (row: any) => {
        return optionPermission.find((a: any) => a.value === row.rowData.havePermission)?.label
      },
      width: 200
    },
    {
      field: 'command',
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      textAlign: 'center',
      visible: true,
      fixedType: 'right',
      commandItems: commandList
    }
  ]

  const submit = (data: any) => {
    if (typeModal === 'View' || typeModal === 'Edit') {
      const obj = {
        id,
        files: data,
        isUploadFile: true
      }
      editApi(obj)
        .unwrap()
        .then((rs: any) => {
          if (rs.isValid === true) { 
            notificationSuccess(t('SaveSuccessful'))
          } else { }
        }).catch(() => notificationError(t('SaveFailure')))
    }
  }

  const dataSourceChange = (val: any) => {
    setListFile(val)
  }

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      listFile.splice(item.index, 1)
      if (typeModal === 'View') {
      }
      setListFile([...listFile])
    } else if (item.id === 'DOWNLOAD') {
      downloadFile(item.rowData?.path, item.rowData?.name)
    }
  }

  const onCellChange = (props: CellChangeArgs<any>, handleCallback: any) => {
    const { rowData, indexRow, field } = props
    const item: IFileResponse = rowData

    if (field === 'name') {
    }

    handleCallback(item, indexRow)
  }

  return (
    <Fragment>
      <GridComponent
        id={'parent'}
        key={'parent'}
        dataSource={listFile}
        showToolbar={false}
        columns={headerColumns ?? []}
        defaultValue={defaultValue}
        onDataChange={dataSourceChange}
        onCellChange={onCellChange}
        commandSettings={commandSettingsDefault}
        commandClick={commandClick}
        t={t}
        format={{
          decimalSeparator: configNumber.decimalSeparatorDisplay,
          thousandSeparator: configNumber.thousandSeparatorDisplay,
          decimalScale: typeDecimal('quantity')
        }}
        editAble={true}
        showEmptyText={false}
      />

      {typeModal !== 'View' && <div className='d-flex ' style={{ margin: "1rem", width: "30%" }}>
        <FileUpload
          name="file"
          labelSize=''
          isLabel={false}
          callback={(item: IFileResponse[]) => {
            setTimeout(() => {
              setListFile((prev: any[] = []) => {
                const files = (item ?? []).map((f: IFileResponse) => ({
                  ...f,
                  permission: 0
                }))

                return [...(prev ?? []), ...files]
              })
            }, 100)
          }}
        />

        {
          typeModal === 'View' && <Button
            color="primary"
            className="update-btn update-todo-item ms-2"
            onClick={() => {
              submit(listFile)
            }}>
            {t('Save')}
          </Button>
        }
      </div>}
    </Fragment>
  )
}

export default TabAttachFilePermission