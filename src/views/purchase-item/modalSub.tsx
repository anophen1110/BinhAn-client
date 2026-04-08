// ** React Imports
import { Fragment, useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  Modal,
  ModalBody,
  Button,
  Form,
  Row,
  Col
} from 'reactstrap'

import { Scrollbars } from 'react-custom-scrollbars-2'
import { useTranslation } from 'react-i18next'
import { messageBox, notificationError, notificationSuccess } from '@components/notifications'
import { usePurchaseRequestDetail } from './hooks'
import ModalHeader from "@components/modal-header"
import SelectTableBox from '@components/select/select-table'
import { useEmployeeHrm } from '@src/redux/hrm/hooks/employee'
import { columnsSelectTable_Code_Name } from '@src/utility/selectTable'
import { isNullOrUndefined, isStringNullOrEmpty } from '@src/utility/hooks/isNullOrUndefined'
import { getOption } from '@src/utility/stores/getOption'
import { userSubject } from '@src/configs/acl/ability'
import { getEmployeeHrmData, getOptionsEmployeeHrm } from '../shared-modal/function/getData'
import { useDashboard } from '../dashboard/hook'
import { getCurrentOrganizationId } from '@src/utility/Utils'

interface Iprops {
  openModal: boolean
  handleModal: any
  windowSize: any
  data: any[]
  type: string
  setType: any
}
const SubModal = (props: Iprops) => {
  const { openModal, handleModal, data, windowSize, type, setType } = props
  const { t } = useTranslation()
  const { updateActionApi, checkInit } = useDashboard()
  const { getEmployeePagingApi } = useEmployeeHrm()
  const { editMultiApi } = usePurchaseRequestDetail()
  const [optionEmployee, setOptionEmployee] = useState<any[]>([])
  
  const optionStatusPurchase = getOption({ name: 'TRANG_THAI_DAT_HANG' }).filter(a => a.value === 3 || a.value === 4)
  const {
    control,
    setValue,
    reset,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors }
  } = useForm<any>({
    mode: 'onChange'
  })

  const handleModalOpened = () => {
    if (type === 'AssignedWork') {
      getOptionsEmployeeHrm({ getEmployeePagingApi, setOption: setOptionEmployee, t, stringFilter: type === 'AssignedWork' ? 'departmentName~=Mua hàng;' : 'departmentName~=Kỹ thuật;' })
    } else if (type === 'AssignedTechnical') {
      getEmployeeHrmData({
        setOption: setOptionEmployee,
        filter: [
          { key: 'organizationId', keyCode: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' },
          { key: 'status', keyCode: 'status', ope: '!=', value: 6, predicate: ';' },
          { key: 'status', keyCode: 'status', ope: '!=', value: 7, predicate: ';' },
          { key: 'departmentName', keyCode: 'departmentName', ope: '~=', value: 'Kỹ thuật', predicate: ';' }
        ],
        pageSize: 500
      })
    }
  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    clearErrors()
    reset()
    setType('')
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='primary' disabled={checkInit === 1} className='update-btn update-todo-item me-1'>
          {t('Save')}
        </Button>
        <Button color='secondary' onClick={handleModal} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = (item: any) => {
    if (type === 'AssignedWork' && isStringNullOrEmpty(item?.assignedEmployeeId)) {
      setError(
        'err',
        { type: 'custom', message: t('RequestEnterEmployee') }
      )
      return
    } if (type === 'AssignedTechnical' && isStringNullOrEmpty(item?.textField15)) {
      // setError(
      //   'err',
      //   { type: 'custom', message: t('RequestEnterEmployee') }
      // )
      // return
    } else if (type === 'UpdateStatusPurchase' && isNullOrUndefined(item?.statusPurchase)) {
      setError(
        'err',
        { type: 'custom', message: t('RequestSelectStatus') }
      )
      return
    }
    if (type === 'AssignedTechnical') {
      updateActionApi({
        Action: 'AssignedTechnical',
        Screen: 'PurchaseItem',
        JData: item.userId,
        JDetail: JSON.stringify(data.map((a: any) => {
          return {
            id: a.id,
            textField15: item.textField15,
            textField14: item.textField14,
            textField13: item.textField13
          }
        }))
      }).unwrap().then((rs: any) => {
        if (rs.isValid) {
          handleModal()
          notificationSuccess(t('Request Successful'))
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
    } else if (type === 'AssignedWork') {
      updateActionApi({
        Action: 'AssignedWork',
        Screen: 'PurchaseItem',
        JData: item.userId,
        JDetail: JSON.stringify(data.map((a: any) => {
          return {
            id: a.id,
            asignedEmployeeId: item.assignedEmployeeId,
            asignedEmployeeCode: item.assignedEmployeeCode,
            asignedEmployeeName: item.assignedEmployeeName
          }
        }))
      }).unwrap().then((rs: any) => {
        if (rs.isValid) {
          handleModal()
          notificationSuccess(t('UpdateSuccess'))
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
    } else {
      editMultiApi({
        TypeEdit: type,
        listEditMulti: data.map((a: any) => {
          a.statusPurchase = item.statusPurchase
          return a
        })
      })
        .unwrap()
        .then((rs: any) => {
          if (rs.errors.length === 0) {
            handleModal()
            notificationSuccess(t('Aprroval Successful'))
          } else {
            notificationError(t(rs.errors[0].errorMessage))
          }
        })
        .catch(() => notificationError(t('Aprroval Fails')))
    }
  }
  return (
    <Modal
      isOpen={openModal}
      toggle={handleModal}
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <Form
        id='form-modal-tenants'
        className='todo-modal'
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader typeModal={'Edit'} handleModal={handleModal} title={type === 'AssignedWork' ? 'WorkAssign' : type === 'AssignedTechnical' ? 'Request for drawings' : 'UpdateStatus'} stageId={`${userSubject.PurchaseItem}_${type === 'AssignedWork' ? 'WorkAssign' : 'UpdateStatus'}`} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <Row className='gy-1 mb-1'>
              <Col lg={12} md={12} xs={12}>
                {type === 'AssignedWork' && <SelectTableBox
                  control={control}
                  name='assignedEmployeeId'
                  label={t('Assigned person')}
                  labelSize='label-medium'
                  columns={columnsSelectTable_Code_Name}
                  options={optionEmployee}
                  placeholder={t('')}
                  errors={errors.err}
                  required
                  disabled={false}
                  inLine={false}
                  fieldValue='id'
                  fieldLabel='name'
                  callback={(val: any) => {
                    console.log("var", val)
                    
                    setValue('assignedEmployeeCode', val?.code)
                    setValue('assignedEmployeeName', val?.name)
                    setValue('userId', val?.userId)
                    clearErrors()
                  }}
                />}
                {type === 'AssignedTechnical' && <SelectTableBox
                  control={control}
                  name='textField15'
                  label={t('SelectStaff')}
                  labelSize='label-medium'
                  columns={columnsSelectTable_Code_Name}
                  options={optionEmployee}
                  placeholder={t('')}
                  // errors={errors.err}
                  // required
                  disabled={false}
                  inLine={false}
                  fieldValue='id'
                  fieldLabel='name'
                  callback={(val: any) => {
                    setValue('textField14', val?.code)
                    setValue('textField13', val?.name)
                    setValue('userId', val?.userId)
                    clearErrors()
                  }}
                />}
                {type === 'UpdateStatusPurchase' && <SelectTableBox
                  control={control}
                  name='statusPurchase'
                  label={t('Status')}
                  labelSize='label-medium'
                  options={optionStatusPurchase}
                  placeholder={t('')}
                  errors={errors.err}
                  required
                  disabled={false}
                  inLine={false}
                  callback={() => {
                    clearErrors()
                  }}
                />}
              </Col>
            </Row>
          </ModalBody>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
    </Modal>
  )
}

export default SubModal