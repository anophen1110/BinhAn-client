import ModalHeader from "@components/modal-header"
import { useContext, useState } from "react"
import { Col, Form, Modal, ModalBody, Row, TabContent, TabPane } from "reactstrap"
import { IContext, SupplierReviewsContext } from "../useContext"
import { useTranslation } from "react-i18next"
import RowView from "@src/utility/component/RowView"
import { TabComponent, TabItemDirective, TabItemsDirective } from "@syncfusion/ej2-react-navigations"
import { BeEditTable, IBeColumnTable } from "be-table-template"
import { BecoxyResultInterview } from "becoxy-icons"
import ModalFooterView from "@components/modal-footer-view"
import { loadOptionsVendor } from "@src/views/shared-modal/function/loadOption"
import { defaultNumericConfig } from "@src/domain/constants/constantConfigNumeric"
import TabAttachFile from "@src/views/shared-modal/component/tabAttachFile"
import { IFileResponse } from "@src/domain/models/IFileResponse"
import { useSupplierReviews } from "../hooks"
import { userSubject } from "@src/configs/acl/ability"
import { connectString } from '@src/utility/context/map-object'

const ModalView = () => {
  const {
    openModalOrder,
    handleModalOrder,
    windowSize,
    typeModal,
    setDataItem,
    setDataView,
    setDataDetail,
    dataView,
    optionVendor,
    setOptionVendor
  } = useContext<IContext>(SupplierReviewsContext)
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  const { t } = useTranslation()
  const { editApi } = useSupplierReviews()
  const [activeTab, setActiveTab] = useState<number>(0)
  const [listFile, setListFile] = useState<IFileResponse[]>([])

  const handleFormOpened = () => {
    setDataDetail(dataView?.detail)
    const filteredData = dataView?.detail
      .filter((x: any) => !optionVendor?.some((i: any) => i.code === x.code))
      .map((x: any) => ({
        value: x.id,
        label: `${x.code} - ${x.name}`,
        key: x.code,
        code: x.code
      }))
    setOptionVendor((x: any) => [...x, ...filteredData])
    setListFile(dataView?.files || [])
  }
  const methodEvalueteObj: any = {
    0: 'Đang đánh giá',
    1: 'Hoàn thành'
  }
  const handleFormClosed = () => {
    setDataItem({})
    setDataView({})
    setDataDetail([])
    setActiveTab(0)
  }
  const optionEvaluationsType: any = {
    1: 'Tháng',
    2: 'Quý',
    3: 'Năm',
    4: 'Tuỳ chọn'
  }
  const optionEvalueteConnet = [
    {
      value: 0,
      label: 'Bình thường'
    },
    {
      value: 1,
      label: 'Kém'
    },
    {
      value: 2,
      label: 'Tốt'
    }
  ]
  const commandList: any = [{ id: 'ADD', title: 'Đánh giá', icon: <BecoxyResultInterview fontSize={16} />, tooltip: "Đánh giá" }]

  // const handleVendor = (props:any, handleCallback:any) => {
  //   const item: any = props.rowData
  //   const rowData = {...item}
  //   handleCallback(rowData, props.indexRow, props.field)
  // }
  const commandClick = (val: any) => {
    if (val.id === 'ADD') {
      handleModalOrder('modalDetail', openModalOrder.modalDetail)
      setDataItem(val.rowData)

    }
  }
  const headerColumns: IBeColumnTable[] = [
    {
      field: '#',
      headerText: 'STT',
      textAlign: 'center',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      fixedType: 'left'
    },
    {
      field: 'code',
      editType: 'asyncSelect',
      headerText: 'Mã nhà cung cấp',
      editEnable: false,
      // callbackAPI: (props: any, handleCallbackAPI: any) => {
      //   handleVendor(props, handleCallbackAPI)
      // },
      editSelectSettings: {
        fieldValue: 'key',
        options: optionVendor ?? [],
        loadOptions: (a: any, b: any) => loadOptionsVendor(a, b)
      },
      width: 100,
      minWidth: 100,
      maxWidth: 100,
      fixedType: 'left'
    },
    {
      field: 'name',
      editType: 'text',
      headerText: 'Tên Nhà cung cấp',
      editEnable: false,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      fixedType: 'left'
    },
    {
      field: 'totalPoint',
      editType: 'text',
      headerText: 'Tổng điểm đánh giá',
      editEnable: false,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      fixedType: 'left'
    },
    {
      field: 'evalueteConnet',
      editType: 'select',
      headerText: 'Kết quả đánh giá',
      editEnable: false,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      fixedType: 'left',
      textAlign: 'center',
      editSelectSettings: {
        options: optionEvalueteConnet
      },
      template: (props: any) => {
        const t = optionEvalueteConnet.find(x => x.value === props.rowData.evalueteConnet)
        return t?.label
      }
    },
    {
      field: 'description',
      editType: 'text',
      headerText: 'Nội dung đánh giá',
      editEnable: false,
      width: 150,
      minWidth: 150,
      maxWidth: 150,
      fixedType: 'left'
    },
    {
      field: 'command',
      visible: true,
      textAlign: "center",
      commandItems: commandList,
      fixedType: 'right',
      width: 50,
      minWidth: 50,
      maxWidth: 50
    }
  ]

  return (
    <Modal
      isOpen={openModalOrder.modalRead}
      toggle={() => handleModalOrder('modalRead', openModalOrder.modalRead)}
      className='modal-dialog-centered modal-xl'
      contentClassName='p-0'
      onOpened={handleFormOpened}
      onClosed={handleFormClosed}
      backdrop='static'
    >
      <Form
        id="form-general-info"
        className="todo-modal"
      >
        <ModalHeader typeModal={typeModal} handleModal={() => handleModalOrder('modalRead', openModalOrder.modalRead)} title='Supplier reviews' />
        <div
          // autoHide
          // autoHeight
          style={{ maxHeight: windowSize.innerHeight - 180, overflow: 'auto' }}
        // className='modal-Scrollbars'
        >
          <ModalBody>
            <section>
              <div className='box form-box__border mb-3'>
                <h5 className="m-0 form-box__border--title">{t('Employee info')}</h5>
                <Row className="m-0">
                  <Col lg={12} md={12} xs={12}>
                    <RowView label={t('Nội dung đánh giá')} labelSize='label-medium' data={dataView?.name} />
                  </Col>
                  <Col lg={3} md={12} xs={12}>
                    <RowView label={t('Kỳ đánh giá')} labelSize='label-medium' data={optionEvaluationsType[dataView?.evaluationsType]} />
                  </Col>
                  {
                    dataView?.evaluationsType === 1 && <Col lg={3} md={12} xs={12}>
                      <RowView label={t('Tháng')} labelSize='label-medium' data={dataView?.month} />
                    </Col>
                  }
                  {
                    dataView?.evaluationsType === 2 && <Col lg={3} md={12} xs={12}>
                      <RowView label={t('Quý')} labelSize='label-medium' data={dataView?.quarterly} />
                    </Col>
                  }
                  {
                    dataView?.evaluationsType !== 4 && <Col lg={3} md={12} xs={12}>
                      <RowView label={t('Year')} labelSize='label-medium' data={dataView?.year} />
                    </Col>
                  }
                  {
                    dataView?.evaluationsType === 4 && <>
                      <Col lg={3} md={12} xs={12}>
                        <RowView label={t('startDate')} labelSize='label-medium' data={dataView?.startDate} type="date" />
                      </Col>
                      <Col lg={3} md={12} xs={12}>
                        <RowView label={t('endDate')} labelSize='label-medium' data={dataView?.endDate} type="date" />
                      </Col>
                    </>
                  }
                  <Col lg={3} md={12} xs={12}>
                    <RowView label={t('Status')} labelSize='label-medium' data={methodEvalueteObj[dataView?.status]} />
                  </Col>
                  <Col lg={12} md={12} xs={12}>
                    <RowView label={t('Description')} labelSize='label-medium' data={dataView?.description} />
                  </Col>

                  <Col lg={12} md={12} xs={12}>

                  </Col>
                </Row>
              </div>
            </section>
            <section>
              <TabComponent
                overflowMode='Popup'
                heightAdjustMode='Auto'
                className="mb-1"
                animation={{ next: { effect: 'None' }, previous: { effect: 'None' } }}
                selected={(e) => {
                  setActiveTab(e.selectedIndex)
                }}>
                <TabItemsDirective>
                  <TabItemDirective headerText={`${connectString(t, ['List', 'Vendor'])} (${dataView?.detail?.length})`} />
                  <TabItemDirective headerText={`${t('attachmentFile')} (${listFile?.length})`} />
                </TabItemsDirective>
              </TabComponent>
              <div className="box form-box__border d-flex flex-column h-100">
                <TabContent activeTab={activeTab}>
                  <TabPane tabId={0}>
                    <div className='mt-1'>
                      <BeEditTable
                        key={'supplier-reviews'}
                        dataSource={dataView?.detail}
                        //dataSourceChange={(e: IDataSourceChange) => setDataDetail(e.newData)}
                        showBottomToolbar={false}
                        showTopToolbar={false}
                        //defaultValue={defaultValuesDetail}
                        //toolbarBottomItems={toolbarBottomItems}
                        columns={headerColumns ?? []}
                        gridLines={'Both'}
                        commandClick={commandClick}
                        format={{
                          decimalSeparator: config.decimalSeparatorDisplay,
                          thousandSeparator: config.thousandSeparatorDisplay
                        }}
                      //commandClick={commandClick}
                      //onCellChange={onCellChange}
                      />
                    </div>
                  </TabPane>
                  <TabPane tabId={1}>
                    <div className='mb-1'>
                      <div className='box form-box__border mb-2' style={{ padding: '15px' }}>
                        <TabAttachFile
                          typeModal={'View'}
                          listFile={listFile}
                          setListFile={setListFile}
                          editApi={editApi}
                          id={dataView.id}
                          userSubject={userSubject.SupplierReviews}
                        />
                      </div>
                    </div>
                  </TabPane>
                </TabContent>
              </div>
            </section>
          </ModalBody>
        </div>
        <div
          className="d-flex justify-content-end p-1"
          style={{ boxShadow: "0 4px 24px 0 rgb(34 41 47 / 10%)" }}
        >
          <ModalFooterView
            createdDate={dataView.createdDate}
            updatedDate={dataView.updatedDate}
            createdByName={dataView.createdByName}
            updatedByName={dataView.updatedByName}
            handleModal={() => handleModalOrder('modalRead', openModalOrder.modalRead)}
          />
        </div>
      </Form>
    </Modal>
  )
}
export default ModalView