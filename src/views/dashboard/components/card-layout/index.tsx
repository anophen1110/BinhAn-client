import {Fragment} from "react"
// import * as from
import IconCustom from "@components/icon"


interface IOptions {
  value: number,
  title: string
}

const CardLayout = (props: any) => {
  const {data} = props

  return (
    <Fragment>
      <div className='template'>
        <div
          className='card-container px-2 py-1 d-flex flex-column justify-content-between h-100'
          style={{background: data.color}}
        >
          <div className='card-container d-flex flex-column justify-content-between h-100'>
            <div className='card-item__title'>
              {data.icon ?  <IconCustom iconName={data.icon}  size={24} /> : '' }
              <span className='h6 text-white'>{data?.data?.title}</span>
            </div>
            <div className='card-item__value text-white'>
              <span className='h2 text-white'>{data?.data?.value}</span>
            </div>
            {/*<div className='card-item__note text-white'>*/}
            {/*  <span>{data.data.percent}</span> <span>tài sản</span>*/}
            {/*</div>*/}

          </div>

        </div>
      </div>


    </Fragment>
  )
}

export default CardLayout
