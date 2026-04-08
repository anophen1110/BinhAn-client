
import { useContext, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ErrorTicketContext } from '../useContext'
import { IFileResponse } from '@src/domain/models/IFileResponse'
import { BeEditTable, IBeColumnTable } from 'be-table-template'
import { Col, Label, Modal, ModalBody, ModalHeader, Row, TabContent, TabPane } from 'reactstrap'
import Scrollbars from 'react-custom-scrollbars-2'
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations'
import { userSubject } from '@src/configs/acl/ability'
import { formatDateTime } from 'react-table-edit'
import { approvedStatusTemplate } from '@src/utility/Common'
import TabAttachFile from '@src/views/shared-modal/component/tabAttachFile'
import { useDefectReport } from '../hook'

const ModalView = () => {
  // ** Props
  const { t } = useTranslation()
  const {
    openModal,
    handleModal,
    windowSize,
    dataItem,
    setDataItem,
    typeModal
  } = useContext(ErrorTicketContext)

  const { updateDataApi } = useDefectReport()

  const [activeTab, setActiveTab] = useState<number>(0)
  const [dataDetail, setDataDetail] = useState<any[]>([])
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  // ** Function to run when sidebar opens
  const handleFormOpened = () => {
    setListFile(dataItem.file ?? [])
    setDataItem({ ...dataItem })
  }

  // ** Function to run when sidebar closes
  const handleModalDetailClosed = () => {
    setDataItem({})
    setDataDetail(dataItem.er)
    setListFile([])
  }

  const headerColumns: IBeColumnTable[] = [
    {
      field: 'displayOrder',
      headerText: "STT",
      textAlign: 'center',
      visible: true,
      width: 70,
      allowFiltering:false
    },
    {
      field: 'orderCode',
      headerText: "Số đơn hàng",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'orderDate',
      headerText: "Ngày đặt hàng",
      visible: true,
      width: 150,
      type: 'date',
      textAlign:"center"
    },
    {
      field: 'itemFulfillmentCode',
      headerText: "Phiếu xuất kho",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'exportDate',
      headerText: "Ngày xuất hàng",
      visible: true,
      width: 150,
      type: 'date',
      textAlign:"center"
    },
    {
      field: 'productCode',
      headerText: "Mã SPKH",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'productName',
      headerText: "Tên SPKH",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'productCodeInternal',
      headerText: "Mã SPNB",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'productNameInternal',
      headerText: "Tên SPNB",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'unitCode',
      headerText: "ĐVT",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'quantity',
      headerText: "Số lượng xuất kho",
      visible: true,
      width: 150,
      type: 'string',
      textAlign:"right"
    },
    {
      field: 'quantityExport',
      headerText: "Số lượng lỗi",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'lotNumber',
      headerText: "Số lô",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'dateArise',
      headerText: "Thời gian phát sinh",
      visible: true,
      width: 150,
      type: 'date'
    },
    {
      field: 'addressArise',
      headerText: "Địa điểm phát sinh",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'isReport',
      headerText: "Báo cáo với khách hàng",
      visible: true,
      editEnable: false,
      textAlign:"center",
      width: 150,
      type: 'checkbox'  
    },
    {
      field: 'reportDate',
      headerText: "Thời hạn báo cáo",
      visible: true,
      width: 150,
      type: 'date'
    },
    {
      field: 'issuedNumber',
      headerText: "Các số ban hành đã xảy ra",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'reason',
      headerText: "Lý do trả",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'preCause',
      headerText: "Nguyên nhân sơ bộ",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'orderType',
      headerText: "Loại đơn hàng",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'cause',
      headerText: "Nguyên nhân",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'handl',
      headerText: "Phương án xử lý",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'durationDate',
      headerText: "Thời hạn hoàn thành đối sách",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'description',
      headerText: "Đối sách",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'completeDate',
      headerText: "Thời hạn hoàn thành sửa/bù lỗi",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'departmentName',
      headerText: "Bộ phận chịu trách nhiệm",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'note',
      headerText: "Ghi chú",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'cost',
      headerText: "Chi phí xử lý",
      visible: true,
      width: 150,
      type: 'string'
    },
    {
      field: 'proces',
      headerText: "Trạng thái duyệt",
      visible: true,
      width: 150,
      type: 'string'
    }
  ]

  const renderFields: any[] = [
    {
      value: dataItem.code, label: "Số phiếu"
    },
    {
      value: formatDateTime(dataItem.orderDate) ?? "", label: "Ngày tạo"
    },
    {
      value: dataItem.customerName, label: "Đơn vị vận chuyển"
    },
    {
      value: dataItem.employeeName ?? '', label: "Người tạo"
    },
    {
      value: dataItem.reference, label: "Tham chiếu"
    },
    {
      value: dataItem.departmentName, label: "Bộ phận"
    },
    {
      value: dataItem.note, label: "Ghi chú"
    },
    {
      value: formatDateTime(dataItem.reportDate) ?? "", label: "Thời hạn báo cáo"
    },
    {
      value: approvedStatusTemplate(dataItem),
      label: "Status"
    }
  ]

  return (
    <Modal
      isOpen={openModal.modalDetail}
      backdrop='static'
      toggle={() => handleModal('modalDetail')}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleModalDetailClosed}
    >
      <ModalHeader
        handleModal={() => handleModal('modalDetail')}
        typeModal='View'
        title='Orders'
      />
      <Scrollbars
        autoHide
        universal
        autoHeight
        autoHeightMin={180}
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className='box form-box__border mb-1'>
            <h5 className='m-0 form-box__border--title'>{t('General information')}</h5>
            <Row className="m-0">
              {
                renderFields.map((item: any, index: number) => (
                  <Col lg={6} md={12} xs={12} className='p-0' key={index}>
                    <div className='d-flex form-row-inline label-medium px-50'>
                      <Label className='form-label'>{t(item?.label || "")}</Label>
                      <div className='form-input-content'>
                        <p>{item?.value || ""}</p>
                      </div>
                    </div>
                  </Col>
                ))
              }
            </Row>
          </div>
          <section>
            <TabComponent
              overflowMode='Scrollable'
              heightAdjustMode='Auto'
              className="m-0"
              animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
              selectedItem={activeTab}
              selected={(e) => {
                setActiveTab(e.selectedIndex)
              }}>
              <TabItemsDirective>
                <TabItemDirective headerText={t("Chi tiết")} />
                <TabItemDirective headerText={`${t("Attached")} (${listFile?.length})`}/>
              </TabItemsDirective>
            </TabComponent>
            <div className="box form-box__border d-flex flex-column h-100">
              <TabContent activeTab={activeTab}>
                <TabPane tabId={0}>
                  <div className='px-1 table-edit mx-1 mb-1'>
                    <BeEditTable
                      key={'defectReportDetail'}
                      dataSource={dataDetail}
                      haveSum={true}
                      columns={headerColumns}
                      addDisable={true}
                      showTopToolbar={true}
                      gridLines={'Both'}
                      allowTextWrap={true}
                      t={t}
                    />
                  </div>
                </TabPane>
                <TabPane tabId={1}>
                  <div className='px-1 mb-1'>
                    <TabAttachFile
                      userSubject={userSubject.ErrorTicket}
                      typeModal={typeModal}
                      listFile={listFile}
                      setListFile={setListFile}
                      editApi={updateDataApi}
                      id={dataItem}
                    />
                  </div>
                </TabPane>
              </TabContent>
            </div>
          </section>
        </ModalBody>
      </Scrollbars>
      <div
        className="d-flex justify-content-end p-1"
        style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
      >
        {/* <ModalFooterView
          createdDate={dataItem.createdDate}
          updatedDate={dataItem.updatedDate}
          createdByName={dataItem.createdByName}
          updatedByName={dataItem.updatedByName}
          handleModal={handleModal()}
        /> */}
      </div>
    </Modal>
  )
}

export default ModalView