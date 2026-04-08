import {Button} from "reactstrap"
import {Link} from "react-router-dom"
import {ArrowLeft} from "becoxy-icons"
import { useTranslation } from "react-i18next"

const NotPermission = () => {
  const { t } = useTranslation()
  return (
    <>
      <div className='content-center pt-5 pb-5'>
        <div style={{ padding: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div>
            <h4 style={{ marginBottom: 1.5 }}>
              {t("You are not authorized!")}
            </h4>
            <p style={{ color: 'text.secondary' }}>{t("Please contact your site administrator.")}</p>
            <Link to={'/'}>
              <Button color={'primary'}>
                <ArrowLeft fontSize={18} /> {t("Dashboards")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default NotPermission