import FileUpload from '@components/file-upload'
import { messageBoxConfirmDelete, notificationError } from '@components/notifications'
//import IconXlsx from '@src/assets/images/icons/file-icons/icon-excel.svg'
import IconXls from '@src/assets/images/icons/file-icons/icon-xls.svg'
import IconPdf from '@src/assets/images/icons/file-icons/icon-pdf.svg'
import IconPhoto from '@src/assets/images/icons/file-icons/icon-photo.svg'
import IconVideo from '@src/assets/images/icons/file-icons/icon-video.svg'
import IconDoc from '@src/assets/images/icons/file-icons/icon-word.svg'
import IconJson from '@src/assets/images/icons/file-icons/js.png'
import IconTxt from '@src/assets/images/icons/file-icons/txt.png'
import IconZip from '@src/assets/images/icons/file-icons/icon-zip.svg'
import IconRar from '@src/assets/images/icons/file-icons/icon-rar.svg'

import { userAction } from '@src/configs/acl/ability'
import initAbility from '@src/configs/acl/initialAbility'
import themeConfig from '@src/configs/themeConfig'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import {  headerPreviewTemplate, sizeTemplate } from '@src/utility/Common'
import { mapObjectDate } from '@src/utility/context/map-object'
import moment from 'moment'
import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import TableEdit, { IColumnTable } from 'react-table-edit'
import { downloadFile } from '@src/utility/Utils'
import { FileAttachmentViewer } from '@components/file-video-viewer'

interface IProps{
  userSubject:any
  typeModal:string
  listFile:any[]
  setListFile:any
  dataItem?:any
  uploadAttachApi?:any
  addDisable?:boolean
  editDisable?:boolean
  listObjectDate?: string[]
}
const AttachFileComponent = (props: IProps) => {
  const { t } = useTranslation()

  const {
    userSubject,
    typeModal,
    listFile,
    setListFile,
    dataItem,
    uploadAttachApi,
    addDisable,
    editDisable,
    listObjectDate
  } = props

  const [commandClick, setCommandClick] = useState<any>({})
  const [openModalPreview, setOpenModalPreview] = useState<boolean>(false)
  const [selectedFile, setSelectedFile] = useState<any>()
 
  const handleModalPreviewFile = () => {
    setOpenModalPreview(!openModalPreview)
  }


  const fileExtended: any = {
    docx: IconDoc,
    json: IconJson,
    txt: IconTxt,
    pdf: IconPdf,
    xlsx: IconXls,
    xls: IconXls,
    mp4: IconVideo,
    jpg: IconPhoto,
    png: IconPhoto,
    jpeg: IconPhoto,
    rar: IconRar,
    zip:IconZip
  }

  const renderIconFile = (extended: string) => {
    return (
      <img src={fileExtended[extended]} alt="file-icon" height="20"/>
    )
  }

  const getTypeFile = (fileName:any) => {
    let extension = ""
    let foundDot = false

    for (let i = fileName.length - 1; i >= 0; i--) {
      if (fileName[i] === '.') {
        foundDot = true
        break
      }
      extension = fileName[i] + extension
    }

    return foundDot ? extension : ""
  }
  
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
    { id: 'VIEW_FILE', title: t('View'), icon: 'Eye', tooltip: t("View") },
    { id: 'DOWNLOAD', title: t('Download'), icon: 'Download', tooltip: t("Download") },
    typeModal !== 'Detail' && initAbility.can(userAction.DELETE, userSubject)
    && { id: 'DELETE', title: t('Delete'), icon: 'Trash2', tooltip: t("Delete") }
  ]


  const submit = (data: any) => {
    if (typeModal === 'View' || typeModal === 'Detail' || typeModal === 'Read') {
      uploadAttachApi(mapObjectDate({ ...dataItem, file: data, files: data }, listObjectDate ?? ['']))
        .unwrap()
        .then((rs: any) => {
          if (rs.isValid === true) {} else {}
        }).catch(() => notificationError(t('Failure')))
    }
  }

  const rowChange = (item: IFileResponse, index: number, field: string) => {

    listFile[index] = item
    if (field === 'title') {
      submit(listFile)
    }

    return field === ''
  }


  const headerColumns: IColumnTable[] = [
    {
      field: 'icon',
      type: 'text',
      headerText: 'Icon',
      width: 50,
      textAlign:'center',
      template: (e:any) => {
        return (
          <div>{renderIconFile(getTypeFile(e?.type))}</div>
        )
      }
    },
    {
      field: 'title',
      type: 'text',
      editEnable: typeModal !== 'Detail' && userSubject !== 'ProductNorms',
      headerText: 'Title',
      width: 150
    },
    {
      field: 'name',
      type: 'text',
      headerText: 'File name',
      visible: true,
      width: 150
    },
    {
      field: 'date',
      type: 'text',
      headerText: 'Ngày tạo',
      width: 120,
      template:(e:any) => {
        return (
          <Fragment>
            {moment(e.date).isValid() && e.date ? moment(e.date).format(themeConfig.system.dateFormatMoment) : undefined}
          </Fragment>
        )
      }
    },
    {
      field: 'size',
      type: 'text',
      headerText: 'Size',
      width: 100,
      template: sizeTemplate  
    },
    {
      field: 'command',
      visible: true,
      headerText: 'Action',
      width: 120,
      textAlign: 'center',
      fixedType: 'right',
      commandItems: commandList
    }
  ]


  const handleDelete = () => {
    listFile.splice(commandClick.index, 1)
    setListFile([...listFile])
    submit(listFile)
  }

  useEffect(() => {
    if (commandClick.id === 'DELETE') {      
      messageBoxConfirmDelete(t, handleDelete, '')
    } else if (commandClick.id === 'DOWNLOAD') {
      downloadFile(commandClick.rowData?.path, commandClick.rowData?.name)
    } else if (commandClick.id === "VIEW_FILE") {
      setOpenModalPreview(true)
      setSelectedFile({
        ...commandClick.rowData,
        url: commandClick.rowData?.path,
        type: commandClick.rowData?.type
      })
    }
  }, [commandClick])

  return (
    <Fragment>
      <TableEdit
        key={'TableFile'}
        dataSource={listFile}
        setDataSource={setListFile}
        defaultValue={defaultValue}
        rowChange={rowChange}
        columns={headerColumns}
        commandClick={setCommandClick}
        addDisable={addDisable ?? true}
        editDisable={editDisable ?? false}
      />
      {!addDisable &&
      <div style={{ marginTop: "1rem", width: "30%"}}>
        <FileUpload
          name="file"
          labelSize=''
          isLabel={false}
          callback={(item: IFileResponse[]) => {
            const dataNew = item.map((x:any) => {
              const date = (new Date).toISOString()
              return {
                ...x, 
                date
              }
            })
            setTimeout(() => {
              setListFile((e: any[]) => [...e, ...dataNew])
              submit([...listFile, ...item])
            }, 100)
          } }
        />
      </div>
      }
      {openModalPreview && 
      <FileAttachmentViewer
        data={listFile}
        zIndex={9999}
        value={selectedFile}
        handleModal={handleModalPreviewFile}
        openModal={openModalPreview}
        headerTemplate={headerPreviewTemplate(handleModalPreviewFile)}
      />}
    </Fragment>
  )
}

export default AttachFileComponent