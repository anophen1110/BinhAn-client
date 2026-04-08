import { useEffect, useState } from "react"
import { Button, Modal, ModalBody } from "reactstrap"
import ModalHeader from "@components/modal-header"
import Scrollbars from "react-custom-scrollbars-2"
import { useTranslation } from "react-i18next"
import { configNumber, isObjEmpty, numericFormatted, typeDecimal } from "@src/utility/Utils"
import api from "@src/infra/api"
import { ExternalInterfaceExtend } from "@esvndev/es-react-table-interface"
import initAbility from "@src/configs/acl/initialAbility"

interface IProps {
  data?: any
}
export const InventoryWarehouseView = (props: IProps) => {
  const { data } = props
  const { t } = useTranslation()
  const [openModalInventory, setOpenModalInventory] = useState<boolean>(false)
  const [dataTable, setDataTable] = useState<any[]>([])
  const viewIdTable = 'Inventory'
  const handle = () => {
    setOpenModalInventory(!openModalInventory)
  }
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  const getData = () => {
    if (!isObjEmpty(data)) {
      const query = [...[{ keyCode: 'productId', key: 'productId', value: data?.productId, ope: '==', predicate: ";" }], ...[]]
      api.configApi.getdataview({
        ParaJson: JSON.stringify({
          Filter: JSON.stringify(query),
          Order: '',
          PageNumber: 1,
          PageSize: 100,
          Keyword: '',
          ViewId: 'Inventory',
          StateId: 'Inventory'
        })
      }).then((res: any) => {
        setTimeout(() => {
          if (setDataTable) {
            setDataTable(res?.data ?? [])
          }
          handle()
        }, 100)
      })
    }
  }
  const handleModalClosed = () => {
    setDataTable([])
  }

  return (
    <div>
      <div className="d-flex justify-content-end align-items-center">
        <div>
          {numericFormatted({ value: data?.stockQuantity ?? 0, type: 'quantity' })}
        </div>
        <div onClick={() => {
          getData()
        }} color='light' className='e-outline b-1 outline-circle'>
          i
        </div>
      </div>
      {openModalInventory && <Modal
        isOpen={openModalInventory}
        toggle={handle}
        contentClassName='p-0'
        className='modal-xl'
        onOpened={() => { }}
        onClosed={handleModalClosed}
        backdrop={'static'}
        keyboard={false}
      >
        <ModalHeader typeModal={"View"} handleModal={handle} title='Warehouse' />
        <Scrollbars
          autoHide
          autoHeight
          autoHeightMax={windowSize.innerHeight - 220}
          autoHeightMin={windowSize.innerHeight - 220}
        >
          <div className='mb-1 table-edit'>
            <ModalBody>
              <ExternalInterfaceExtend
                stateId={viewIdTable}
                height={windowSize.innerHeight - 180}
                viewIdTable={viewIdTable}
                initAbility={initAbility}
                dataSource={dataTable}
                format={{
                  decimalSeparator: configNumber.decimalSeparatorDisplay,
                  thousandSeparator: configNumber.thousandSeparatorDisplay,
                  decimalScale: typeDecimal('quantity')
                }}
                currentPageDefault={1}
                rowsPerPageDefault={100}
                t={t}
                allowPaging={true}
                windowSize={windowSize}
                hasIndex
              />
            </ModalBody>
          </div>
        </Scrollbars>
        <div
          className='d-flex justify-content-end p-1'
          style={{ boxShadow: '0 4px 24px 0 rgb(34 41 47 / 10%)' }}
        >
          <Button color='secondary' onClick={handle} outline>
            {t('Close')}
          </Button>
        </div>
      </Modal>}
    </div>

  )
}
