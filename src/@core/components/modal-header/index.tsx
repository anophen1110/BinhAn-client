import { HelpEventOpen } from "@esvndev/es-template-help"
import { Edit, HelpCircle, Info, Plus, X } from "becoxy-icons"
import { useTranslation } from "react-i18next"

const ModalHeader = (props: any) => {
  // ** Props
  const { title, handleModal, typeModal, icon, disableHelp, stageId } = props
  const { t } = useTranslation()


  const handleModalIcon = () => {
    if (icon) {
      return icon
    } else {
      if (typeModal === 'Edit' || typeModal === 'Approval') {
        return <Edit fontSize={20} className='me-1' />
      } else if (typeModal === 'View') {
        return <Info fontSize={20} className='me-1' />
      } else if (typeModal === 'Order') {
        return <span className="e-icons e-sorting-1 me-1" style={{ fontSize: '17px' }}></span>
      } else if (typeModal === 'Process') {
        return <span className="e-flat e-icons e-paste-match-destination me-1" style={{ fontSize: '17px' }}></span>
      } else if (typeModal === 'Duplicate') {
        return <span className="e-flat e-icons e-flat e-icons e-copy me-1" style={{ fontSize: '17px' }}></span>
      } else {
        return <Plus fontSize={20} className='me-1' />
      }
    }
  }

  const handleHelp = () => {
    const newStateId = `${stageId}_${typeModal}`
    HelpEventOpen(newStateId)
  }

  return (
    <div className='modal-header d-flex align-items-center justify-content-between'>
      <h5 className='modal-title'>
        {handleModalIcon()} {t(title)}
      </h5>
      <div className='todo-item-action d-flex align-items-center'>
        {!disableHelp && (
          <HelpCircle fontSize={20} className="me-50 fw-normal mt-25 cursor-pointer" onClick={handleHelp} />
        )}
        <X
          className='fw-normal mt-25 cursor-pointer'
          fontSize={20}
          onClick={handleModal}
        />
      </div>
    </div>
  )
}

export default ModalHeader