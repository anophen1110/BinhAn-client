// ** Third Party Components
import Chart from 'react-apexcharts'

// ** Reactstrap Imports
import { Card, CardBody } from 'reactstrap'

const TinyChartStats = props => {
  // ** Props
  const { title, stats, options, series, type, height } = props

  return (
    <Card className='card-tiny-line-stats'>
      <CardBody className='pb-50'>
        <h6>{title}</h6>
        <h2 className='fw-bolder mb-1'>{stats}</h2>
        <Chart options={options} series={series} type={type} height={height} />
      </CardBody>
    </Card>
  )
}

export default TinyChartStats

// ** Default Props
TinyChartStats.defaultProps = {
  height: 100
}
