/* eslint-disable indent */
import React, { Fragment, useEffect, useState, useContext } from 'react'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'
import { useTranslation } from 'react-i18next'
import { IContext, VendorContext } from './useContext'
import { notificationError, notificationSuccess } from '@components/notifications'
import { useObject } from '../object/hook'
import { apiExternalInterface } from '@src/utility/Common'
import { canContextMenuItems } from './contextMenu'
import { CanPer } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import { IRowSelected } from '@src/domain/models/ITableGrid'
import { IQueryFilter } from '@src/domain/models/IModel'
import { getCurrentOrganizationId, localeLanguage } from '@src/utility/Utils'
import { ExternalInterfaceExtend, HeaderExternalInterface, IButtonToolbar, IToolbarTemplate, ToolbarTemplate } from '@components/es-external-interface/src'
import { getOption } from '@src/utility/stores/getOption'
import { ImportExcel } from 'becoxy-icons'
import initAbility from '@src/configs/acl/initialAbility'
import { Input } from 'reactstrap'

const MySwal = withReactContent(Swal)

const Table = React.memo(() => {
  const { t } = useTranslation()
  const { checkInit, deleteObjectApi, getObjectByIdApi } = useObject()
  const { handleModal, setTypeModal, setDataSet, setTypeCustomer, handleModalImport
    , windowSize, setObjectId, setObjectName, setObjectBankData, setObjectContactData, setObjectAddressData } = useContext<IContext>(VendorContext)

  const [dataSelected, setDataSelected] = useState<any>({})
  const optionTypeVendor = getOption({ name: 'LOAI_NCC' })
  const optionStatusActive = getOption({ name: 'TRANG_THAI_SU_DUNG' })
  const optionTypeScope = getOption({ name: 'LOAI_PHAM_VI' })

  const [dataSourceFilter, setDataSourceFilter] = useState<any[]>([])
  const [listContextHide, setListContextHide] = useState<any>(undefined)
  const [type, setType] = useState<number | null>(null)
  const [status, setStatus] = useState<any>(1)
  const [isSubcontractor, setIsSubcontractor] = useState<boolean>(false)
  const stageId = userSubject.Vendor
  const querySelectDefault: IQueryFilter[] = [
    { key: 'organizationId', value: getCurrentOrganizationId(), ope: '==', predicate: ';' },
    { key: 'isVendor', value: true, ope: '==', predicate: ';' }
  ]

  const FilterOption = {
    Filter: [
      {
        key: 'organizationId',
        value: getCurrentOrganizationId(),
        ope: '==',
        predicate: ';'
      },
      {
        key: 'isVendor',
        value: true,
        ope: '==',
        predicate: ';'
      }
    ],
    Order: "",
    PageNumber: 1,
    PageSize: 100,
    Keyword: "",
    ViewId: "Vendor",
    StateId: "Vendor"
  }

  const contextMenuOpen = (args: any): void => {
    if (args.rowInfo.rowData !== undefined) {
      switch (args.rowInfo.rowData.isActive) {
        case 0:
          setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
          break
        case 1:
          setListContextHide({ list: ['APPROVAL'], type: 'HIDE' })
          break
        case 2:
          setListContextHide({ list: ['CANCEL'], type: 'HIDE' })
          break
      }
    }
  }

  // const handleImport = () => {
  //   handleModalImport()
  // }

  useEffect(() => {
    setDataSourceFilter((old: any[]) => [
      ...old,
      { key: 'scope', data: optionTypeScope },
      { key: 'status', data: optionStatusActive },
      { key: 'type', data: optionTypeVendor }
    ])
  }, [])

  const paramToolbar: IToolbarTemplate[] = [
    {
      width: 200,
      type: 'select',
      placeholder: 'TypeVendor',
      data: type,
      setData: setType,
      option: optionTypeVendor,
      isClearable: true,
      keyCode: 'type',
      t,
      position: 'left'
    },
    {
      width: 200,
      type: 'select',
      placeholder: 'Status',
      data: status,
      setData: setStatus,
      isClearable: true,
      option: optionStatusActive,
      keyCode: 'status',
      t,
      position: 'left'
    },
    {
      template: <>
        <Input
          type='checkbox'
          checked={isSubcontractor}
          onChange={(val: any) => {
            setIsSubcontractor(val.target.checked)
          }}
        /> 
        <span className='ms-50'>{t('IsSubcontractor')}</span>
      </>,
      data: isSubcontractor,
      keyCode: 'isSubcontractor',
      t,
      position: 'left'
    }
  ]
  const toolbarTemplate = ToolbarTemplate(paramToolbar)

  const handleContextMenuClick = (args: any) => {
    const rowData = args.rowInfo?.rowData
    if (rowData) {
      if (args.item.id === 'EDIT') {
        if (setTypeModal) {
          setTypeModal((old: any) => ({ ...old, modal: 'Edit' }))
        }
        getObjectByIdApi(args.rowInfo?.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            setTypeCustomer(rs.type)
            handleModal('modal')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'MANAGEMENT_ADDRESS') {
        getObjectByIdApi(args.rowInfo?.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            setObjectId(args.rowInfo.rowData.id)
            setObjectName(args?.rowInfo?.rowData?.name)
            setObjectAddressData(rs?.listAddress)
            handleModal('modalAddress')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'MANAGEMENT_CONTACT') {
        getObjectByIdApi(args.rowInfo?.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            setObjectId(args.rowInfo.rowData.id)
            setObjectName(args?.rowInfo?.rowData?.name)
            setObjectContactData(rs?.listContact)
            handleModal('modalContact')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'MANAGEMENT_BANK') {
        getObjectByIdApi(args.rowInfo?.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            setObjectId(args.rowInfo.rowData.id)
            setObjectName(args?.rowInfo?.rowData?.name)
            setObjectBankData(rs?.listBank)
            handleModal('modalBank')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'VIEW') {
        if (setTypeModal) {
          setTypeModal((old: any) => ({ ...old, modal: 'View' }))
        }
        getObjectByIdApi(args.rowInfo?.rowData.id)
          .unwrap()
          .then((rs: any) => {
            setDataSet((old: any) => ({ ...old, modal: rs }))
            setTypeCustomer(rs.type)
            handleModal('modal')
          })
          .catch(() => notificationError(t('getDataError')))
      } else if (args.item.id === 'DELETE') {
        MySwal.fire({
          title: t('Confirm'),
          text: t('confirmDeleteText'),
          // icon: 'warning',
          allowOutsideClick: false,
          showCancelButton: true,
          confirmButtonText: t('Delete'),
          cancelButtonText: t('Cancel'),
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger ms-1'
          },
          buttonsStyling: false
        }).then(async (result) => {
          if (result.value) {
            if (args.rowInfo?.rowData.id) {
              deleteObjectApi(args.rowInfo?.rowData.id).unwrap()
                .then((rs: any) => {
                  if (rs.isValid) {
                    notificationSuccess(t('deleteSuccess'))
                  } else {
                    notificationError(t(rs.errors))
                  }
                })
                .catch(() => notificationError(t('deleteFail')))

            }
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
          }
        })
      }
    }
  }

  const rowSelected = (args: IRowSelected) => {
    if (args.selected && !args.rightClick) {
      setDataSelected(args.selected)
    }

    if (!args.selected && !args.rightClick) {
      setDataSelected({})
    }
  }

  const handleAdd = () => {
    handleModal('modal')
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, modal: 'Add' }))
    }
  }
  const handleDoubleContextMenuClick = (arg: any) => {
    if (setTypeModal) {
      setTypeModal((old: any) => ({ ...old, modal: 'View' }))
    }
    getObjectByIdApi(arg?.rowData.id)
      .unwrap()
      .then((rs: any) => {
        setDataSet((old: any) => ({ ...old, modal: rs }))
        setTypeCustomer(rs.type)
        handleModal('modal')
      })
      .catch(() => notificationError(t('getDataError')))
  }
  const buttonAction: IButtonToolbar[] = [
    {
      actionClick: handleAdd,
      title: t('Add'),
      icon: 'Plus',
      userAction: userAction.ADD,
      userSubject: userSubject.Vendor
    }
  ]
  const handleImport = () => {
    handleModalImport()
    if (setTypeModal) {
      setTypeModal('ImportExcel')
    }
  }
  return (
    <Fragment>
      <HeaderExternalInterface
        breadCrumb={{ breadCrumbActive: t('Manage Vendor') }}
        buttons={buttonAction}
        CanPer={CanPer}
        t={t}
      />
      <div className="table-edit" style={{ height: `${windowSize.innerHeight - 195}px` }}>
        <ExternalInterfaceExtend
          initAbility={initAbility}
          localeLanguage={localeLanguage}
          stateId={stageId}
          height={windowSize.innerHeight - 185}
          viewIdTable={stageId}
          stateChildId={[
            { stateId: 'ObjectAddressView', stateName: 'Address', querySelectDefault: [{ key: 'objectId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }] },
            { stateId: 'ObjectContactView', stateName: 'Contact', querySelectDefault: [{ key: 'objectId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }] },
            { stateId: 'ObjectBankView', stateName: 'AccountBank', querySelectDefault: [{ key: 'objectId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';' }] },
            // { stateId: 'ObjectWorkProcessView', stateName: 'WorkProcess', querySelectDefault: [{key: 'objectId', ope: '==', value: dataSelected?.[0]?.id, predicate: ';'}]  },
            { stateId: 'AttachFile', stateName: '' }
          ]}
          titleChild={dataSelected?.[0]?.code}
          currentPageDefault={1}
          rowsPerPageDefault={100}
          queryOrderDefault={[]}
          queryKeyDataView={[status, type, isSubcontractor]}
          checkInit={checkInit}
          dataSourceFilter={dataSourceFilter}
          handleContextMenuClick={handleContextMenuClick}
          rowSelected={rowSelected}
          dataSelected={dataSelected}
          listContextHide={listContextHide}
          querySelectDefault={querySelectDefault}
          contextMenuOpen={contextMenuOpen}
          handleDoubleContextMenuClick={handleDoubleContextMenuClick}
          canContextMenuItems={canContextMenuItems}
          isSelectMulti={false}
          t={t}
          api={apiExternalInterface}
          toolbarTemplate={toolbarTemplate}
          paramToolbar={paramToolbar}
          allowPaging={true}
          hasIndex
          ultilities={{
            showPrint: false,
            template: [
              {
                align: 'right',
                position: 'Top',
                template: <CanPer I={userAction.ADD} a={userSubject.Vendor}>
                  <div>
                    <ImportExcel
                      title={t('ImportExcel')}
                      fontSize={16}
                      style={{ fontWeight: 'bold' }}
                      onClick={handleImport}
                    />
                  </div>

                </CanPer>
              }
            ]
          }}
        />
      </div>
    </Fragment>
  )
})

export default Table