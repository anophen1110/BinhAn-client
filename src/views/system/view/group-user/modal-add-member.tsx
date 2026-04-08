// ** React Imports
import { Fragment, useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form } from 'reactstrap'
import { isObjEmpty } from '@src/utility/Utils'
import { GroupUserContext } from './useContext'
import { useTranslation } from 'react-i18next'
import Swal from 'sweetalert2'
import {IFDataGroupUserUser} from "@src/views/system/domain/models/IGroupUser"
import withReactContent from 'sweetalert2-react-content'
import { useSystemGroupUser } from './hooks'
import {notificationError, notificationSuccess} from '@components/notifications'
import GridTableTemplate from '@components/grid-table-template'
import Avatar from '@components/avatar'
import Scrollbars from 'react-custom-scrollbars-2'
import ModalHeader from '@components/modal-header'
import { IGridColumns } from '@src/domain/interfaces/IGridColumns'
const MySwal = withReactContent(Swal)

const userTemplate = (props: any) => {
  return (
    <div className="d-flex align-items-center">
      <div>
        <Avatar img={props.photo === '' ? '' : props.photo} initials content={props.loginName ? props.loginName : ''} imgHeight='30' imgWidth='30' />
      </div>
      <div className="ms-50">
        <div id="Emptext" className="fw-bolder">{props.loginName}</div>
      </div>
    </div>
  )
}

export const headerColumns: IGridColumns[] = [
  {
    type: 'checkbox',
    width: '50'
  },
  {
    isPrimaryKey: true,
    field: 'loginName',
    headerText: "User",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    template: userTemplate,
    clipMode:'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: true,
    field: 'firstName',
    headerText: "First name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: true,
    field: 'lastName',
    headerText: "Last name",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip'
  },
  {
    isPrimaryKey: true,
    field: 'email',
    headerText: "Email",
    visible: true,
    width: 100,
    maxWidth: 120,
    minWidth: 80,
    clipMode:'EllipsisWithTooltip'
  }
]

const ModalComponent = () => {
  // ** Props
  const { t } = useTranslation()
  const { openModalAddMember, handleModalAddMember, dataItem, setDataItem, windowSize } = useContext(GroupUserContext)
  // ** States
  const [pageSize, setPageSize] = useState(20)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [data, setData] = useState([])
  const [selections, setSelections] = useState([])
  const [totalItem, setTotalItem] = useState(0)

  const {
    addUserGroupUserApi,
    getPagingUsersApi
  } = useSystemGroupUser()
  // ** States


  const defaultValues: IFDataGroupUserUser = {
    id: "",
    roleId: "",
    listUserId: []
  }

  const {
    // control,
    handleSubmit,
    clearErrors,
    reset,
    setValue,
    // formState: { errors }
    formState: { }
  } = useForm<IFDataGroupUserUser>({
    mode: 'onChange',
    defaultValues
  })

  const dataToRender = () => {
    getPagingUsersApi({
      $keyword: searchTerm,
      $skip: (currentPage - 1) * pageSize,
      $top: pageSize,
      $roleId: dataItem?.role?.id
    }).unwrap()
      .then((rs) => {
        setTimeout(() => {
          rs.items.forEach((element: any) => {
            if (selections?.findIndex((e: any) => e.id === element.id) !== -1) {
              element.isChecked = true
            }
          })
          setData(rs.items)
          setTotalItem(rs.total)
        }, 100)
      })
      .catch(() => notificationError(t('getDataError')))
  }

  useEffect(() => {
    if (dataItem?.role?.id) {
      dataToRender()
    }
  }, [currentPage, pageSize, searchTerm])

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    if (dataItem?.role?.id) {
      setValue('roleId', dataItem?.role?.id)
    }
    if (!isObjEmpty(dataItem)) {
      Object.entries(dataItem).forEach(
        ([name, value]: any) => {
          if (name.includes("Date") || name.includes("date")) {
            setValue(name, value ? new Date(value) : undefined)
          } else {
            setValue(name, value)
          }
        }
      )
    } else {
      reset()
    }
    if (dataItem?.role?.id) {
      dataToRender()
    }
  }

  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    setSelections([])
    setDataItem({})
    clearErrors()
  }
  // ** Function to reset fileds
  const handleCancel = () => {
    handleModalAddMember()
  }

  const removeAllItem = () => {
    setSelections([])
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color="primary" className="me-1">
          {t('Save')}
        </Button>
        <Button color="secondary" onClick={handleCancel} outline className="me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = (data: any) => {
    if (selections?.length > 0) {
      if (dataItem?.role?.countUsers + selections?.length > dataItem?.role?.maxUsers) {
        MySwal.fire({
          title: t('Confirm'),
          text: t('The service plan you are using has a user limit set! Please upgrade to be able to add users.'),
          allowOutsideClick: false,
          icon: 'error',
          showCancelButton: true,
          confirmButtonText: t('Update now'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            window.location.href = "/subscription"
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      } else {
        selections.forEach((element: any) => {
          data.listUserId.push(element.id)
        })
        addUserGroupUserApi(data).unwrap()
          .then((rs) => {
            if (rs.isValid === true) {
              handleModalAddMember()
              notificationSuccess(t('addSuccess'))
            } else {
              for (let i = 0; i < rs.errors.length; i++) {
                if (rs.errors[i].propertyName === 'listUserId') {
                  MySwal.fire({
                    title: t('Confirm'),
                    text: t('The service plan you are using has a user limit set! Please upgrade to be able to add users.'),
                    allowOutsideClick: false,
                    icon: 'error',
                    showCancelButton: true,
                    confirmButtonText: t('Update now'),
                    cancelButtonText: t('Cancel'),
                    customClass: {
                      confirmButton: 'btn btn-primary',
                      cancelButton: 'btn btn-danger ms-1'
                    },
                    buttonsStyling: false
                  }).then(async (result) => {
                    if (result.value) {
                      window.open('https://admin.becoxy.com/subscription')
                    }
                  })
                }
              }
            }
          })
          .catch(() => notificationError(t('addFailed')))
      }
    } else {
      notificationError(`${t('Please select user')}`)
    }
  }
  
  const toolbarOptions = [
    {
      template: () => {
        return (
          <div className={`${selections?.length === 0 ? 'd-none' : ''}`} >
            <div className='d-flex justify-content-start mt-25'>
              <div className='me-1'> {t('Selected')} <strong>{selections?.length}</strong></div>
              <div onClick={removeAllItem} style={{ color: 'red' }} className='cursor-pointer'> {t('Deselect')} </div>
            </div>
          </div >
        )
      },
      align: 'right'
    }
  ]
  return (
    <Modal
      isOpen={openModalAddMember}
      toggle={handleModalAddMember}
      className='modal-dialog-centered modal-lg-1'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
      backdrop='static'
      keyboard={false}
    >
      <Form id='form-modal-globalZone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader handleModal={handleModalAddMember} typeModal={'Add'} title={`${t(dataItem?.role?.name)}`} />
        <Scrollbars autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div className='box form-box__border mb-2 p-2'>
              <h5 className='m-0 form-box__border--title'>{t('Select member')}</h5>
              <GridTableTemplate
                resource='tableUsers'
                idTable='Users'
                setDataSelected={setSelections}
                dataSelected={selections}
                // selectionSettings={{ persistSelection: true }}
                dataTable={data}
                height={windowSize.innerHeight - 420}
                columns={headerColumns ?? []}
                showToolbar={true}
                toolbarTemplate={toolbarOptions}
                showColumnChooser={false}
                allowFilter={false}
                allowSort={false}
                allowPaging={true}
                showPagination={true}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                setCurrentPage={setCurrentPage}
                pageSize={pageSize}
                setPageSize={setPageSize}
                totalItem={totalItem}
                showContextMenu={true}
              />
            </div>
          </ModalBody>
        </Scrollbars>
        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          {renderFooterButtons()}
        </div>
      </Form>
    </Modal>
  )
}

export default ModalComponent
