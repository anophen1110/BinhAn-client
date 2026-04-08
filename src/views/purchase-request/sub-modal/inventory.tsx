import { useContext, useEffect, useState } from 'react'
import { isObjEmpty } from '@src/utility/Utils'
import { PurchaseRequestContext } from '../useContext'
import { Button, Modal, ModalBody } from 'reactstrap'
import Scrollbars from 'react-custom-scrollbars-2'
import ModalHeader from "@components/modal-header"
import { useProduct } from '@src/redux/pim/hook/product'
import { useTranslation } from 'react-i18next'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
import { userSubject } from '@src/configs/acl/ability'

const ModalInventoryComponent = () => {
  const { t } = useTranslation()

  const {
    handleModalInventory,
    openModalInventory,
    setDataInventory,
    dataInventory,
    windowSize
  } = useContext(PurchaseRequestContext)
  const { getProductInventoryApi } = useProduct()
  const [data, setData] = useState<any[]>([])


  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig

  const headerColumns: IBeColumnTable[] = [
    {
      field: '',
      headerText: 'NO',
      textAlign: 'center',
      template: (props: any) => {
        return (props.indexRow + 1)
      },
      width: 70,
      minWidth: 70,
      maxWidth: 70,
      fixedType: 'left'
    },
    {
      field: 'productCode',
      headerText: "productCode",
      visible: true,
      width: 100,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'productName',
      headerText: "productName",
      visible: true,
      width: 200,
      minWidth: 200,
      maxWidth: 450
    },
    {
      field: 'name',
      headerText: 'Warehouse',
      visible: true,
      width: 150,
      minWidth: 150,
      maxWidth: 300
    },
    {
      field: 'stockQuantity',
      headerText: 'stockQuantity',
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'reservedQuantity',
      headerText: "ReservedQuantity",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200
    },
    {
      field: 'plannedQuantity',
      headerText: "PlannedQuantity",
      type: 'number',
      editType: 'numeric',
      haveSum: true,
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200
    }
  ]

  useEffect(() => {
    if (!isObjEmpty(dataInventory) && openModalInventory) {
      getProductInventoryApi({
        productId: dataInventory.productId
      })
        .unwrap()
        .then((rs: any) => {
          const data = rs.map((x: any) => {
            x.productCode = dataInventory.productCode
            x.productName = dataInventory.productName
            return x
          })
          setTimeout(() => {
            setData(data)
          }, 100)
        })
        .catch()
    }
  }, [openModalInventory])

  const handleModalOpened = () => { }

  const handleModalClosed = () => {
    setData([])
    setDataInventory({})
  }

  return (
    <Modal
      isOpen={openModalInventory}
      toggle={handleModalInventory}
      contentClassName='p-0'
      className='modal-xl'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={"View"} handleModal={handleModalInventory} title='Warehouse' stageId={`${userSubject.PurchaseRequest}_${"Inventory"}`} />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className="d-flex flex-column h-100">
            <BeEditTable
              key={'parent'}
              dataSource={data}
              showBottomToolbar={false}
              showTopToolbar={false}
              haveSum={true}
              columns={headerColumns ?? []}
              gridLines={'Both'}
              commandSettings={commandSettings}
              allowTextWrap={true}
              wrapSettings={wrapSettings}
              t={t}
              format={{
                decimalSeparator: config.decimalSeparatorDisplay,
                thousandSeparator: config.thousandSeparatorDisplay
              }}
              addDisable
              editDisable
            />
          </div>
        </ModalBody>
      </Scrollbars>
      <div className='customizer-footer px-2 pb-2 text-end position-relative'>
        <Button color='secondary' onClick={handleModalInventory} outline>
          {t('Close')}
        </Button>
      </div>
    </Modal>
  )
}

export default ModalInventoryComponent