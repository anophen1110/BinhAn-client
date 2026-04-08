import { useContext, useEffect, useState } from 'react'
import { isObjEmpty } from '@src/utility/Utils'
import { ImportWarehouseContext } from '../useContext'
import { Button, Modal, ModalBody } from 'reactstrap'
import Scrollbars from 'react-custom-scrollbars-2'
import ModalHeader from "@components/modal-header"
import { useProduct } from '@src/redux/pim/hook/product'
import { useTranslation } from 'react-i18next'
import { BeEditTable, IBeColumnTable, ICommandSettings, IWrapSettings } from 'be-table-template'
import { defaultNumericConfig } from '@src/domain/constants/constantConfigNumeric'
const InventoryComponent = () => {
  const {
    handleModalIW,
    openModalIW,
    dataSetIW,
    setDataSetIW,
    windowSize
  } = useContext(ImportWarehouseContext)
  const { getProductInventoryApi } = useProduct()
  const { t } = useTranslation()
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    if (!isObjEmpty(dataSetIW.inventory) && openModalIW.inventory) {
      getProductInventoryApi({
        productId: dataSetIW.inventory?.productId
      })
        .unwrap()
        .then((rs: any) => {
          const data = rs.map((x: any) => {
            x.productCode = dataSetIW.inventory?.productCode
            x.productName = dataSetIW.inventory?.productName
            return x
          })
          setTimeout(() => {
            setData(data)
          }, 100)
        })
        .catch()
    }
  }, [openModalIW.inventory])

  const handleModalOpened = () => {

  }
  // ** Function to run when sidebar closes
  const handleModalClosed = () => {
    setData([])
    setDataSetIW((old: any) => ({ ...old, inventory: {} }))
  }
  const handleModal = () => {
    handleModalIW('inventory')
  }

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
      editType: 'numeric',
      type: 'number',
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
      editType: 'numeric',
      type: 'number',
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
      editType: 'numeric',
      type: 'number',
      haveSum: true,
      visible: true,
      textAlign: 'right',
      width: 120,
      minWidth: 100,
      maxWidth: 200
    }
  ]
  const wrapSettings: IWrapSettings = { wrapMode: 'Header' }
  const commandSettings: ICommandSettings = {
    confirmDialog: true
  }
  const localConfig = localStorage.getItem('configNumeric')
  const config = localConfig ? JSON.parse(localConfig) : defaultNumericConfig
  return (
    <Modal
      isOpen={openModalIW.inventory}
      toggle={handleModal}
      contentClassName='p-0'
      className='modal-xl'
      onOpened={handleModalOpened}
      onClosed={handleModalClosed}
      backdrop={'static'}
      keyboard={false}
    >
      <ModalHeader typeModal={"View"} handleModal={handleModal} title='Warehouse' />
      <Scrollbars
        autoHide
        autoHeight
        autoHeightMax={windowSize.innerHeight - 180}>
        <ModalBody>
          <div className="d-flex flex-column h-100">
            <BeEditTable
              key={'dataCEE'}
              dataSource={data}
              showBottomToolbar={false}
              showTopToolbar={false}
              haveSum={true}
              addDisable
              editDisable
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
            />
          </div>
        </ModalBody>
        <div className='customizer-footer px-2 pb-2 text-end position-relative'>
          <Button color='secondary' onClick={handleModal} outline>
            {t('Close')}
          </Button>
        </div>
      </Scrollbars>
    </Modal>
  )
}

export default InventoryComponent