import {Fragment} from "react"
import classnames from "classnames"
import * as Icon from 'becoxy-icons'
import {Card} from "reactstrap"

const CardCount = (props: any) => {
  const {data} = props

  const renderIcon = (name: string) => {
    switch (name) {
    case 'trial':
      return (
        <Icon.UserPlus className='me-50' fontSize={18} />
      )

    case 'official':
      return (
        <Icon.UserCheck className='me-50' fontSize={18} />
      )

    case 'maternity':
      return (
        <Icon.Users className='me-50' fontSize={18} />
      )

    case 'other':
      return (
        <Icon.UserX className='me-50' fontSize={18} />
      )
    default :
      return ''
    }

  }
  return (
    <Fragment>
      <Card className='h-100 w-100 p-1 d-flex flex-column' style={data?.style ?? {}}>
        {data.data.map((item: any, index:number) => {
          return (
            <div
              key={index}
              style={item.name === 'total' ? {order: 0} : {order: 1}}
              className={
                classnames('card-count-item', {
                  first: item.name === 'total'
                })
              }>
              <div className='d-flex card-count-wrapper'>
                <div className='card-count__title'>
                  <span>
                    {renderIcon(item.name)}
                  </span>
                  <span  style={item?.styleTitle ?? {}}>{item?.title}</span>
                </div>
                <div className='card-count__value'>
                  <span style={item?.styleValue ?? {}}>{item?.value}</span>
                </div>

              </div>

            </div>
          )
        })}

      </Card>

    </Fragment>
  )
}
export default CardCount
