// ** React Imports
import React, { Fragment, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalBody, Button, Form } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import * as yup from "yup"
import { yupResolver } from '@hookform/resolvers/yup'
import Scrollbars from 'react-custom-scrollbars-2'
import { connectString } from '../../func'
import api from '../../ultility/api'
import { mapObjectError, notificationError, notificationSuccess } from '../../libs/notifications'
import ModalHeader from '../../libs/modal-header'
import SelectTableBox from '../../libs/select-table'
import { ColumnsTable, GridComponent } from 'es-grid-template'
import { SelectComp } from '../../libs/select/select'
import { localeLanguage } from '../ExternalInterface/func'

const headerColumns: ColumnsTable = [
  {
    field: 'selection_column',
    textAlign: 'center',
    width: 40,
    fixed: 'left'
  },
  {

    field: 'loginName',
    editType: 'text',
    headerText: 'User',
    editEnable: true,
    width: 100,
    fixedType: 'left'
  },
  {
    field: 'name',
    editType: 'text',
    headerText: 'Identity',
    editEnable: true,
    width: 100,
    fixedType: 'left'
  },
  {
    field: 'email',
    editType: 'text',
    headerText: 'Email',
    editEnable: true,
    width: 100,
    fixedType: 'left'
  }
]

interface IProps {
  // t: any
  dataItem: any
  openModal: boolean
  setOpenModal: any
  handleModal: any
  windowSize: any
}

const ModalAddIdentity = (props: IProps) => {
  // ** Props
  const { t } = useTranslation()
  const {
    // t,
    openModal,
    setOpenModal,
    handleModal,
    windowSize,
    dataItem
  } = props

  // ** States
  const [pageSize, setPageSize] = useState(20)
  const [currentPage, setCurrentPage] = useState(1)
  const [data, setData] = useState([])
  const [selections, setSelections] = useState([])
  const [typeIdentity, setTypeIdentity] = useState(0)
  const [totalItem, setTotalItem] = useState(0)

  // ** States

  const formSchema = yup.object().shape({
    listPrivile: yup.array()
      .min(1, connectString(t, ["Privilege", "isRequired"]))
  })

  const defaultValues: any = {
    listPrivile: [],
    listRole: []
  }

  const {
    control,
    handleSubmit,
    setError,
    reset,
    clearErrors,
    formState: { errors }
  } = useForm<any>({
    mode: 'onChange',
    defaultValues,
    resolver: yupResolver(formSchema)
  })

  const optionObject = [
    { value: 0, label: t("User") },
    { value: 1, label: t("Group user") }
  ]

  const dataToRender = () => {
    if (typeIdentity === 1) {
      api.genericPermissionApi.getPagingGroupUserByResourceApi({
        $keyword: '',
        $skip: (currentPage - 1) * pageSize,
        $top: pageSize,
        $resourceId: dataItem?.id
      })
        .then((rs) => {
          setTimeout(() => {
            setData(rs.items)
            setTotalItem(rs.total)
          }, 100)
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    } else {
      api.genericPermissionApi.getPagingUserByResourceApi({
        $keyword: '',
        $skip: (currentPage - 1) * pageSize,
        $top: pageSize,
        $resourceId: dataItem?.id,
        $productId: dataItem?.product?.id
      })
        .then((rs) => {
          setTimeout(() => {
            setData(rs.items)
            setTotalItem(rs.total)
          }, 100)
        })
        .catch(() => {
          notificationError(t('getDataError'))
        })
    }
  }

  useEffect(() => {
    if (dataItem?.id) {
      dataToRender()
    }
  }, [currentPage, pageSize, typeIdentity])

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    if (dataItem?.id) {
      dataToRender()
    }
  }

  // ** Function to run when sidebar closes
  const handleFormClosed = () => {
    setSelections([])
    reset()
    clearErrors()
  }
  // ** Function to reset fileds
  const handleCancel = () => {
    handleModal()
  }

  const removeAllItem = () => {
    setSelections([])
  }

  // ** Renders Footer Buttons
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button
          color="primary"
          className="me-1">
          {t('Save')}
        </Button>
        <Button color="secondary" onClick={() => handleCancel()} outline className="me-1">
          {t('Close')}
        </Button>
      </Fragment>
    )
  }

  const onSubmit = (data: any) => {
    if (selections?.length > 0) {
      if (typeIdentity === 1) {
        data.listRole = []
        selections.forEach((element: any) => {
          data.listRole.push(element.id)
        })
        api.genericPermissionApi.addPermissionGroupUserApi(data)
          .then((rs) => {
            if (rs.isValid === true) {
              handleModal()
              notificationSuccess(t('addSuccess'))
            } else {
              mapObjectError(rs, setError, t)
              notificationError(t('addFailed'))
            }
          }).catch(() => notificationError(t('addFailed')))
      } else {
        data.listUser = []
        selections.forEach((element: any) => {
          data.listUser.push(element.id)
        })
        api.genericPermissionApi.addPermissionUserApi(data)
          .then((rs) => {
            if (rs.isValid === true) {
              handleModal()
              notificationSuccess(t('addSuccess'))
            } else {
              mapObjectError(rs, setError, t)
              notificationError(t('addFailed'))
            }
          }).catch(() => notificationError(t('addFailed')))
      }
    } else {
      notificationError(t('Please select identity'))
    }
  }

  return (
    <Modal
      isOpen={openModal}
      toggle={() => setOpenModal(!openModal)}
      className='modal-dialog-centered modal-lg-1'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
    >
      <Form id='form-modal-globalZone' className='todo-modal' onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader handleModal={() => setOpenModal(!openModal)} typeModal={'Add'} title={dataItem.title} />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 180}>
          <ModalBody>
            <div className='box form-box__border mb-1'>
              <h5 className='m-0 form-box__border--title'>{t('Select object')}</h5>
              <div className='mb-1'>
                <SelectTableBox
                  control={control}
                  name="listPrivile"
                  label={t("Privilege")}
                  labelSize='label-small'
                  required={true}
                  inLine={false}
                  placeholder={t("Select")}
                  options={dataItem?.privileges}
                  errors={errors.listPrivile}
                  isMulti
                />
              </div>
              <GridComponent
                columns={headerColumns}
                dataSource={data}
                rowSelected={(a: any) => setSelections(a?.selected ?? [])}
                selectionSettings={{
                  type: 'multiple',
                  mode: 'checkbox',
                  selectedRowKeys: selections.map((item: any) => {
                    return item?.rowId ?? item?.id
                  })
                }}
                toolbarItems={[
                  {
                    align: 'left',
                    template: <div style={{ width: 200 }} >
                      <SelectComp
                        options={optionObject}
                        value={typeIdentity}
                        onChange={(e: any) => {
                          console.log(e)
                          
                          setTypeIdentity(e)
                          setSelections([])
                        }}
                        width={200}
                      />
                    </div>,
                    position: 'Top'
                  },
                  {
                    align: 'left',
                    position: 'Top',
                    template: <div style={{ width: 200 }} className={`${selections.length === 0 ? 'd-none' : ''}`} >
                      <div className='d-flex justify-content-start mt-25'>
                        <div className='me-1'> {t('Selected')} <strong>{selections.length}</strong></div>
                        <div onClick={removeAllItem} style={{ color: 'red' }} className='cursor-pointer'> {t('Deselect')} </div>
                      </div>
                    </div >
                  }
                ]}
                pagination={{
                  total: totalItem ?? 0,
                  currentPage,
                  pageSize,
                  pageSizeOptions: [20, 50, 100, 200, 500, 1000],
                  onChange: (page: number, pagerSize: number) => {
                    setCurrentPage(page)
                    setPageSize(pagerSize)
                  },
                  locale: localeLanguage?.gridTable?.pager,
                  showTotal: (total: any, range: any) => `${range[0]}-${range[1]} / ${total} ${t ? t(localeLanguage?.gridTable?.pager?.items ?? t('items')) : 'items'}`
                }}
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
    </Modal >
  )
}

export default ModalAddIdentity
