import ModalHeader from "@components/modal-header"
import { Fragment, useContext } from "react"
import Scrollbars from "react-custom-scrollbars-2"
import { Button, Modal, ModalBody } from "reactstrap"
import { IContext, PaymentWaitingContext } from "../useContext"
import { useTranslation } from "react-i18next"
import { userSubject } from "@src/configs/acl/ability"
import { ExternalInterface } from "@esvndev/es-react-table-interface"
import { getCurrentOrganizationId, localeLanguage } from "@src/utility/Utils"
import { rowDataBound } from "@syncfusion/ej2-react-grids"
import { apiExternalInterface } from "@src/utility/Common"
import { IQueryFilter } from "@src/domain/models/IModel"
import initAbility from "@src/configs/acl/initialAbility"

const ModalViewComponent = () => {
  const { t } = useTranslation()
  const { openModalPW, handleModalPW, windowSize, setListData, listDatapurchaseOrderCode } = useContext<IContext>(PaymentWaitingContext)

  const querySelectDefault: IQueryFilter[] = [
    { keyCode: 'purchaseOrderCode', key: 'purchaseOrderCode', ope: '==', value: listDatapurchaseOrderCode, predicate: ';' },
    { keyCode: 'organizationId', key: 'organizationId', ope: '==', value: getCurrentOrganizationId(), predicate: ';' }
  ]
  const stateId = 'ListAdvanceRequest'
  const handleModalOpened = () => {
    // listDataa(listData, setListData)
  }

  const handleModalClosed = () => {
    setListData([])
  }

  const handleCancel = () => {
    handleModalPW('modalView')
  }
  const renderFooterButtons = () => {
    return (
      <Fragment>
        <Button color='secondary' onClick={handleCancel} outline>
          {t('Close')}
        </Button>
      </Fragment>
    )
  }
  // const listDataa = (data?: any[], setData?: (newData: any[]) => void) => {
  // // Chỉnh sửa dữ liệu trước khi set
  //   const updatedData = data?.map(item => ({
  //     ...item
  //   }))

  //   if (setData) {
  //     setData(updatedData ?? [])
  //   }
  // }
  return (
    <Modal
      isOpen={openModalPW.modalView}
      toggle={handleCancel}
      className='modal-dialog-centered modal-xl modal-detail'
      contentClassName='p-0'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
    >
      <ModalHeader typeModal={'View'} handleModal={handleCancel} title='POWaiting' stageId={`${userSubject.PaymentWaiting}_${"ListRequest"}`} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className="box form-box__border d-flex flex-column h-100">
            <h5 className="m-0 form-box__border--title">{t('ListRequest')}</h5>
            <div className="mt-1">
              <ExternalInterface
                initAbility={initAbility}
                localeLanguage={localeLanguage}
                rowClassName={rowDataBound}
                height={windowSize.innerHeight - 180}
                stateId={stateId}
                viewIdTable={stateId}
                currentPageDefault={1}
                rowsPerPageDefault={100}
                isShowSearch={false}
                queryKeyDataView={[]}
                querySelectDefault={querySelectDefault}
                isSelectMulti={true}
                t={t}
                api={apiExternalInterface}
                allowResizing
                hasIndex={true}
              />
            </div>
          </div>
        </ModalBody>
      </Scrollbars>
      <div
        className='d-flex justify-content-end p-1'
        style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
      >
        {renderFooterButtons()}
      </div>
    </Modal>
  )
}

export default ModalViewComponent