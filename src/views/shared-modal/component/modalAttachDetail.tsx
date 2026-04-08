// ** React Imports
import { Fragment, useEffect, useState } from 'react'
import {
  Modal,
  ModalBody,
  Button
} from 'reactstrap'
import { downloadFile, loginId } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import ModalHeader from "@components/modal-header"
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { sizeTemplate } from '@src/utility/Common'
import FileUpload from '@components/file-upload'
import * as Icon from 'becoxy-icons'
import { isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { ColumnsTable, GridComponent } from 'es-grid-template'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'
import { getEmployeeHrmData } from '../function/getData'
interface Iprops {
  typeModal: any,
  file: any
  setFile: any
}
const ModalAttachmentDetail = (props: Iprops) => {
  const { t } = useTranslation()
  const { typeModal, file, setFile } = props
  const [user, setUser] = useState<any>({})
  const [listFile, setListFile] = useState<any>([])
  const [openModal, setOpenModal] = useState<boolean>(false)
  const handleModal = () => {
    setOpenModal(!openModal)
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

  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setListFile(item.rows)
    } else if (item.id === 'DOWNLOAD') {
      downloadFile(item.rowData?.path, item.rowData?.name)
    }
  }
  const handleModalOpened = () => {
    getEmployeeHrmData({setOption: (d:any[]) => setUser(d?.[0]), loginId})
  }
  
  useEffect(() => {
    setListFile(isStringNullOrEmpty(file) ? [] : JSON.parse(file))
  }, [file])
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {

  }

  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }
  const handleSubmit = () => {
    setFile(JSON.stringify(listFile))
    handleModal()

  }
  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        {typeModal !== 'View' && (
          <Button
            onClick={() => { handleSubmit() }}
            color="primary" className="update-btn update-todo-item me-1">
            {t('Save')}
          </Button>
        )}
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }
  
  const commandList: any = typeModal === 'View' ? [{ id: 'DOWNLOAD', title: '', icon: <Icon.Download fontSize={16} />, tooltip: t("Download") }].filter(Boolean) : [
    { id: 'DOWNLOAD', title: '', icon: <Icon.Download fontSize={16} />, tooltip: t("Download") },
    { id: 'DELETE', title: '', icon: <Icon.Trash2 fontSize={16} />, tooltip: t("Delete") }
  ].filter(Boolean)

  const headerColumns: ColumnsTable = [
    {
      headerText: "STT",
      field: "#",
      headerTextAlign: 'center',
      textAlign: 'center',
      width: 50
    },
    {
      field: 'title',
      editType: 'text',
      editEnable: true,
      headerText: t('Title'),
      width: 250
    },
    {
      field: 'name',
      headerText: t('File name'),
      visible: true,
      width: 250
    },
    {
      field: 'size',
      headerText: t('Size'),
      width: 100,
      template: sizeTemplate
    },
    {
      field: 'createdByName',
      headerText: t('AttachmentEmployee'),
      visible: true,
      width: 200
    },
    {
      field: 'createdDate',
      headerText: t('Time'),
      type: 'date',
      visible: true,
      width: 150
    },
    {
      field: 'command',
      visible: true,
      width: 70,
      textAlign: 'center',
      fixedType: 'right',
      commandItems: commandList
    }
  ]
  
  return (
    <div>
      <div className='d-flex justify-content-center align-items-center cursor-pointer' onClick={(e) => {
        e.stopPropagation()
        e.preventDefault()
        handleModal()
      }} >
        <Icon.Paperclip fontSize={16} />
        {listFile.length > 0 ? ` (${listFile.length})` : null}
      </div>
      {openModal && <Modal
        isOpen={openModal}
        keyboard={false}
        toggle={handleCancel}
        className="modal-xl"
        contentClassName="p-0"
        onOpened={handleModalOpened}
        onClosed={handleModalClosed}
        backdrop={'static'}
      >
        <ModalHeader typeModal={'View'} handleModal={handleCancel} title='Attached' />
        <Scrollbars
          autoHide
          autoHeight>
          <ModalBody>
            <div>
              <GridComponent
                key={'TableFile'}
                dataSource={listFile}
                onDataChange={(val: any) => {
                  setListFile(val)
                }}
                editAble
                defaultValue={defaultValue}
                onCellChange={(props: CellChangeArgs<any>, handleCallback: any) => {
                  const { rowData, indexRow } = props
                  handleCallback(rowData, indexRow)
                }}
                columns={headerColumns}
                commandClick={commandClick}
              />
              {typeModal !== 'View' && (
                <div style={{ margin: "1rem", width: "30%" }}>
                  <FileUpload
                    name="file"
                    labelSize=''
                    isLabel={false}
                    callback={(item: IFileResponse[]) => {
                      const _ = item?.map((a: any) => ({
                        ...a,
                        createdBy: user?.id,
                        createdByName: user?.name,
                        createdDate: new Date()
                      }))
                      setTimeout(() => {
                        setListFile((e: any[]) => [...e, ..._])
                      }, 100)
                    }}
                  />
                </div>
              )}
            </div>
          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
      </Modal>}
    </div>
  )
}

export default ModalAttachmentDetail