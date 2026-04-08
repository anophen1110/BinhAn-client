
import { Edit, Info, Plus, X } from "becoxy-icons"
import classNames from "classnames"
import { useTranslation } from "react-i18next"
import { IFDataProps_ModelHeader } from '../type'
import React from 'react'

const ModalHeader = (props: IFDataProps_ModelHeader) => {
  // ** Props
  const { title, handleModal, typeModal = 'Edit', component } = props
  const { t } = useTranslation()


  const handleModalIcon = () => {
    if (typeModal === 'Edit' || typeModal === 'Approval') {
      return <Edit fontSize={17} className='me-1' />
    } else if (typeModal === 'View') {
      return <Info fontSize={17} className='me-1' />
    } else if (typeModal === 'Detail') {
      return <Info fontSize={17} className='me-1' />
    } else if (typeModal === 'Order') {
      return <span className="e-icons e-sorting-1 me-1" style={{ fontSize: '14px' }}></span>
    } else if (typeModal === 'Process') {
      return <span className="e-flat e-icons e-paste-match-destination me-1" style={{ fontSize: '14px' }}></span>
    } else {
      return <Plus fontSize={17} className='me-1' />
    }
  }

  return (
    <div className='modal-header d-flex align-items-center justify-content-between'>
      <div className="d-flex align-items-center justify-content-start">
        <h5 className='modal-title'>
          {handleModalIcon()} {t(title)}
        </h5>
        {component ? component() : <></>}
      </div>
      <div className='todo-item-action d-flex align-items-center'>
        <X
          className={classNames('fw-normal mt-25 cursor-pointer', { 'd-none': !handleModal })}
          fontSize={20}
          onClick={handleModal}
        />
      </div>
    </div>
  )
}

export default ModalHeader