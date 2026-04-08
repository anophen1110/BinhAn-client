import { useEffect, useState } from 'react'
import { isObjEmpty } from '@src/utility/Utils'
import ModalPaymentPlan from '@src/views/purchase-order/sub-modal/modalPaymentPlan'
import { notificationError } from '@components/notifications'
import { t } from 'i18next'
import { usePurchaseOrder } from '@src/views/purchase-order/hooks'

interface IProps {
  data: any
}

const IconViewPaymentPlan = ({ data }: IProps) => {
  const [openModal, setOpenModa] = useState<boolean>(false)
  const [obj, setObj] = useState<any>({})
  const handleModal = () => {
    setOpenModa(!openModal)
  }

  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }

  const [windowSize, setWindowSize] = useState(getWindowSize())
  const { getPurchaseOrderItemApi } = usePurchaseOrder()
  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  return <div>
    <div className="d-flex text-align-center align-items-center">
      <div onClick={() => {
        if (!isObjEmpty(data)) {
          getPurchaseOrderItemApi({ id: data.purchaseOrderId })
            .unwrap()
            .then((rs: any) => {
              setTimeout(() => {
                handleModal()
                setObj(rs)
              }, 100)
            })
            .catch(() => notificationError(t('getDataError')))
        }
      }} color='light' title='Kế hoạch thanh toán' className='e-outline b-1 outline-circle'>
        i
      </div>
    </div>
    <ModalPaymentPlan
      data={obj}
      setData={() => setObj({})}
      handleModalPO={handleModal}
      openModalPO={openModal}
      windowSize={windowSize}
      type={'View'}
    />
  </div>
}

export default IconViewPaymentPlan