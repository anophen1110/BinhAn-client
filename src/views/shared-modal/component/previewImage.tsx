import { Fragment,  useState } from "react"
import avatarDefault from '@src/assets/images/avatars/default-pro.jpg'
import { CDN_URL_VIEW } from "@src/domain/constants"
import ModalPreviewImage from "@components/modal-preview-image"

interface IProps {
  data: string
  width?: number
  height?: number
}
export const PreviewImageTemplate = (props: IProps) => {
  const { data, width, height } = props

  const [openModalInventory, setOpenModalInventory] = useState<boolean>(false)
  const handle = () => {
    setOpenModalInventory(!openModalInventory)
  }

  return (
    <div>
      <Fragment>
        <div  onClick={handle}>
          {data?.split(',').map(a => {
            return <div className='box-image-preview m-auto' style={{ width: width ?? 25, height: height ?? 25 }}>
              <img
                className='border border-1'
                alt=''
                style={{ maxHeight: '100%', maxWidth: '100%' }}
                src={(!a || a === '') ? avatarDefault : a.startsWith("http") ? a : `${CDN_URL_VIEW}/${a}`}
              />
            </div>
          })}
        </div>
      </Fragment>
      {openModalInventory && <ModalPreviewImage
        openModal={openModalInventory}
        handleModal={handle}
        CDN_URL_VIEW={CDN_URL_VIEW ?? ''}
        images={data?.split(',')?.map(a => ({path: a}))}
      />}
    </div>

  )
}
