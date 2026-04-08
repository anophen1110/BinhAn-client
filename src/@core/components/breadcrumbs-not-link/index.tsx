// ** React Imports
import { Link } from 'react-router-dom'

// ** Third Party Components
import { Home } from 'becoxy-icons'

// ** Reactstrap Imports
import {
  Breadcrumb,
  BreadcrumbItem
} from 'reactstrap'
import { IBreadCrumbsNotLinkProps } from '@esvndev/es-react-table-interface/dist/interface'

const BreadCrumbsNotLink = (props: IBreadCrumbsNotLinkProps) => {
  // ** Props
  const { breadCrumbTitle, breadCrumbParent, breadCrumbActive } = props

  return (
    <div className='content-header row'>
      <div className='content-header-left col-md-9 col-12'>
        <div className='row breadcrumbs-top'>
          <div className='col-12'>
            {breadCrumbTitle ? <h2 className='content-header-title float-start mb-0'>{breadCrumbTitle}</h2> : ''}
            <div className='breadcrumb-wrapper vs-breadcrumbs d-sm-block d-none col-12'>
              <Breadcrumb className='breadcrumb-nowrap'>
                <BreadcrumbItem tag='li'>
                  <Link to='/'>
                    <Home fontSize={20} />
                  </Link>
                </BreadcrumbItem>
                {breadCrumbParent && breadCrumbParent.length > 0 && breadCrumbParent?.map((item, index) => {
                  return <BreadcrumbItem key={index} tag='li'>
                    {item.link ? <Link to={item.link}>{item.title}</Link> : item.title}
                  </BreadcrumbItem>
                })}
                <BreadcrumbItem tag='li' active>
                  {breadCrumbActive}
                </BreadcrumbItem>
              </Breadcrumb>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default BreadCrumbsNotLink
