// ** React Imports
import { Fragment, useState } from 'react'
import {
  Modal,
  ModalBody,
  Button
} from 'reactstrap'

import { downloadFile, isObjEmpty, loginId } from '@src/utility/Utils'
import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { messageBox, notificationSuccess } from '@components/notifications'
import ModalHeader from "@components/modal-header"
import { getEmployeeHrmData } from '../shared-modal/function/getData'
import { GridComponent } from 'es-grid-template'
import { sizeTemplate } from '@src/utility/Common'
import { Download, Trash2 } from 'becoxy-icons'
import FileUpload from '@components/file-upload'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { useDashboard } from '../dashboard/hook'
import { CellChangeArgs } from 'es-grid-template/lib/grid-component/type'

const ModalSetFile = (props: {
  openModal: boolean
  handleModal: any
  thisSelected: any
}) => {
  const { openModal, handleModal, thisSelected } = props
  const { updateActionApi } = useDashboard()
  const { t } = useTranslation()
  const [user, setUser] = useState<any>({})
  const [listFile, setListFile] = useState<any>([])
  const handleCancel = () => {
    handleModal()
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
  const handleModalOpened = () => {
    if (isObjEmpty(user)) {
      getEmployeeHrmData({ setOption: (d: any[]) => setUser(d?.[0]), loginId })
    }
  }
  const commandList: any = [
    { id: 'DOWNLOAD', title: '', icon: <Download fontSize={16} />, tooltip: t("Download") },
    { id: 'DELETE', title: '', icon: <Trash2 fontSize={16} />, tooltip: t("Delete") }
  ].filter(Boolean)
  const commandClick = (item: any) => {
    if (item.id === 'DELETE') {
      setListFile(item.rows)
    } else if (item.id === 'DOWNLOAD') {
      downloadFile(item.rowData?.path, item.rowData?.name)
    }
  }
  const handleSubmit = () => {
    updateActionApi({
      Action: 'UpdateAtachFile',
      Screen: 'PurchaseItem',
      JDetail: JSON.stringify([{ id: thisSelected?.id, textField12: JSON.stringify(listFile) }])
    }).unwrap().then((rs: any) => {
      if (rs.isValid) {
        notificationSuccess(t('Successful'))
      } else {
        messageBox({
          t,
          message: rs.errors,
          showConfirm: false,
          textCancel: t('Close'),
          icon: 'error'
        })
      }
    })
      .catch((e) => messageBox({
        t,
        message: e,
        showConfirm: false,
        textCancel: t('Close'),
        icon: 'error'
      }))
    handleModal()
  }
  return (
    <Modal
      isOpen={openModal}
      keyboard={false}
      toggle={handleCancel}
      className="modal-xl"
      contentClassName="p-0"
      onOpened={handleModalOpened}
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
              columns={[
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
              ]}
              commandClick={commandClick}
            />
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
          </div>
        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        <Fragment>
          <Button
            onClick={() => { handleSubmit() }}
            color="primary" className="update-btn update-todo-item me-1">
            {t('Save')}
          </Button>
          <Button color='secondary' onClick={handleCancel} outline>
            {t('Close')}
          </Button>
        </Fragment>
      </div>
    </Modal>
  )
}

export default ModalSetFile