import React, { Fragment } from 'react'
import { Col, Row } from "reactstrap"
import { useTranslation } from "react-i18next"
import RowView from '@src/utility/component/RowView'
import RickEditorInputView from '@components/input/editor-input-view'
import { connectString } from '@src/utility/context/map-object'

const TabTermsView = (props:any) => {
  const {data} = props
  const { t } = useTranslation()  
  return (
    <Fragment>
      <div className='p-1'>
        <section>
          <Row className='gy-1 mb-1'>
            <Col xs={12}>
              <RowView label={connectString(t, ['Terms', 'MH'])} labelSize='label-medium' data={data?.purchaseTermsName} />
            </Col>
            <Col xs={12}>
              <div className='rick_in_tabs'>
                <RickEditorInputView
                  name='Content'
                  label={t('Content')}
                  labelSize='label-medium'
                  value={data?.purchaseTermsContent}
                />
              </div>
            </Col>
          </Row>
        </section>

      </div>
    </Fragment>
  )
}

export default TabTermsView