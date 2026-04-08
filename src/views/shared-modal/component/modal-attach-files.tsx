/* eslint-disable no-unused-vars */
import ModalHeader from "@components/modal-header"
import Sidebar from '@components/sidebar'
import { userSubject } from "@src/configs/acl/ability"
import { IFileResponse } from "@src/domain/models/IFileResponse"
import { useState } from "react"
import { useTranslation } from "@esvndev/es-react-config-setting"
import { Button, ModalBody } from "reactstrap"
import Scrollbars from "react-custom-scrollbars-2"
import AttachFileComponent from "@components/attach-file"

export interface IFProps {
  openSubModal: any
  dataSubModal: any
  setDataDetail: (d: any[]) => void
  dataDetail: any[]
  windowSize?: any
  setOpenSubModal?: React.Dispatch<React.SetStateAction<string>>
}

const ModalAttachFile = (props: IFProps) => {
  const { t } = useTranslation()

  const {
    setOpenSubModal,
    openSubModal,
    windowSize,
    dataSubModal,
    setDataDetail,
    dataDetail
    //setListFile
  } = props
  const [data, setData] = useState<IFileResponse[]>([])

  const lowercaseKeysInArray = (arr: any) => {
    return arr?.map((obj: any) => Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [
        key.charAt(0).toLowerCase() + key.slice(1),
        value
      ])
    )
    )
  }

  const handleFormOpened = () => {
    const data = lowercaseKeysInArray(dataSubModal.listFile)
    if (data) {
      setData(data)
    }
  }

  const handleModalClosed = () => {
    setData([])
  }

  const handleCancel = () => {
    setOpenSubModal?.('')
  }

  const updateTreeData = (nodes: any[], parentIdToFind: number, newData: any): any[] => {
    
    return nodes.map((node) => {
      // 1. Nếu tìm thấy node cần cập nhật
      if (node.rowId === parentIdToFind || node.id === parentIdToFind) {
        // Trả về một bản sao mới của node với dữ liệu đã cập nhật
        return {
          ...node,
          file: newData // Cập nhật trường 'file'
        }
      }

      // 2. Nếu node hiện tại có children, duyệt đệ quy xuống cấp độ con
      if (node.children && node.children.length > 0) {
        const updatedChildren = updateTreeData(node.children, parentIdToFind, newData)

        // Nếu có sự thay đổi trong children, trả về bản sao mới của node cha
        if (updatedChildren !== node.children) {
          return {
            ...node,
            children: updatedChildren
          }
        }
      }

      // 3. Nếu không có thay đổi, trả về node cũ
      return node
    })
  }
  const onSubmit = () => {
    const parentId = dataSubModal.parentId
    const fileData = data
    const updatedDetail = updateTreeData(
      dataDetail,
      parentId,
      fileData
    )
    setDataDetail(updatedDetail)
      
    
    handleCancel()
  }

  return (
    <>
      <Sidebar
        open={openSubModal === 'ATTACH_FILE'}
        toggleSidebar={handleCancel}
        width={1000}
        onOpenHandle={handleFormOpened}
        onCloseHandle={handleModalClosed}
      >
        <ModalHeader
          typeModal={openSubModal}
          handleModal={handleCancel}
          title={`${t("File attached")} - ${dataSubModal?.productName ?? ''}`}
        />
        <Scrollbars
          className='customizer-content'
          style={{ height: `calc(${windowSize.innerHeight - 120}px)` }}
        >
          <ModalBody>
            <AttachFileComponent
              userSubject={userSubject.PurchaseOrder}
              typeModal={openSubModal}
              listFile={data}
              setListFile={setData}
            />
          </ModalBody>


        </Scrollbars>

        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          <Button
            color="primary"
            className="update-btn update-todo-item me-1"
            onClick={onSubmit}>
            {t("Save")}
          </Button>
          <Button color="secondary" onClick={handleCancel} outline className="me-1">
            {t("Close")}
          </Button>
        </div>


      </Sidebar>
    </>

  )
}
export default ModalAttachFile
