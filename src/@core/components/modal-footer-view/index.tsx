import { Fragment, useState } from "react"
import moment from "moment/moment"
import { Button } from "reactstrap"
import { useTranslation } from "react-i18next"
import { isNullOrUndefined } from "@src/utility/hooks/isNullOrUndefined"
import themeConfig from "@src/configs/themeConfig"
import { useWorkflow } from "@src/views/workflow/hooks"
import { useUploadFile } from "@src/utility/hooks/useUploadFile"
import { getToken } from "@src/infra/api/menu"
import { CDN_URL_VIEW, UPLOADFILE } from "@src/domain/constants"
import { WorkflowModalType, WorkflowModal } from 'es-workflow-template'

interface IAuthorModalFooter {
  createdDate: any,
  updatedDate: any,
  createdByName: any,
  updatedByName: any,
  handleModal: any,
  data?: any
  onHandleCompleted?: any
  buttons?: {
    template: React.ReactNode,
    visible?: boolean
  }[]
}

const ModalFooterView = (props: IAuthorModalFooter) => {
  const { t } = useTranslation()
  const {
    createdDate,
    updatedDate,
    createdByName,
    updatedByName,
    handleModal,
    data,
    onHandleCompleted,
    buttons
  } = props

  const [workflowModal, setWorkflowModal] = useState<WorkflowModalType>("")

  const {
    checkInitProcess,
    checkInitComment,
    getProcessApi,
    approveProcessApi,
    approveMultiProcessApi,
    getCommentPagingApi,
    addCommentApi,
    deleteCommentApi,
    getUserCorePagingApi
  } = useWorkflow()

  const { uploadFileApi } = useUploadFile()

  const onApproveCompleted = (props: any) => {
    if (props.isValid) {
      setWorkflowModal("")
      handleModal()
      if (onHandleCompleted) {
        onHandleCompleted(props)
      }
    }
  }

  return (
    <Fragment>
      <div className='align-items-center w-100'>
        <div className='d-flex align-items-center'>
          <p className='m-0'>
            <strong style={{ color: '#5e5873' }}>{t('Created date')}:</strong> <span>{createdDate ? moment(createdDate).format(themeConfig.system.dateTimeFormatMoment) : ""}</span>
          </p>
          <p className='m-0'>
            <strong className='ms-2' style={{ color: '#5e5873' }}>{t('CreatedBy')}:</strong> <span>{createdByName}</span>
          </p>
        </div>
        {!isNullOrUndefined(updatedDate) && !isNullOrUndefined(updatedByName) ? <>
          <div className='d-flex align-items-center'>
            <p className='m-0'>
              <strong style={{ color: '#5e5873' }}>{t('UpdatedDate')}:</strong> <span>{updatedDate ? moment(updatedDate).format(themeConfig.system.dateTimeFormatMoment) : ""}</span>
            </p>
            <p className='m-0'>
              <strong className='ms-2' style={{ color: '#5e5873' }}>{t('UpdatedBy')}:</strong> <span>{updatedByName}</span>
            </p>
          </div>
        </> : <>&nbsp;</>
        }
      </div>
      <div className='align-items-center w-100'>
        <div className='d-flex justify-content-end align-items-center'>
          {data?.hasPermissionApprove &&
            <Button
              className='btn add-todo-item p-0 me-1'
              disabled={!checkInitProcess}
              color='primary' >
              <div
                onClick={(e: any) => {
                  e.preventDefault()
                  setWorkflowModal('approve')
                }}
                className="d-flex btn btn-primary" >
                {t('HandleProcess')}
              </div>
            </Button>
          }
          {buttons?.filter(a => a?.visible !== false)?.map((button, index) => {
            return <Fragment key={index}>{button.template}</Fragment>
          })
          }
          <Button color='secondary' onClick={handleModal} outline>
            {t('Close')}
          </Button>
        </div>
      </div>
      <WorkflowModal
        type={workflowModal}
        setType={setWorkflowModal}
        data={data}
        t={t}
        checkInitProcess={checkInitProcess}
        getProcessApi={getProcessApi}
        approveProcessApi={approveProcessApi}
        approveMultiProcessApi={approveMultiProcessApi}
        checkInitComment={checkInitComment}
        getCommentPagingApi={getCommentPagingApi}
        addCommentApi={addCommentApi}
        deleteCommentApi={deleteCommentApi}
        pagingUserApi={getUserCorePagingApi}
        uploadFileApi={uploadFileApi}
        CDN_URL_VIEW={CDN_URL_VIEW || ""}
        token={getToken() || ""}
        saveUrl={UPLOADFILE.URL_API.UPLOAD_FILE_API}
        onApproveCompleted={onApproveCompleted}
      />
    </Fragment>
  )
}

export default ModalFooterView