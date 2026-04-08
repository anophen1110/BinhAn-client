import React from "react"

// import { Button } from "reactstrap"
// import { Plus, Trash2 } from "becoxy-icons"
import styled from "styled-components"
import { Col, Input, Row } from "reactstrap"
import { Collapse, ColorPicker, InputNumber, Select, Slider } from "rc-master-ui"
import Switch from "@components/switch"

type SizeType = 'small' | 'middle' | 'large' | undefined;

export type ValueYaxis = {
  // text?: string
  opposite?: boolean
  show?: boolean
  stepSize?: number
  min?: number
  max?: number
  seriesName?: string
  group?: string


  thousandSeparator?: string
  decimalSeparator?: string
  suffix?: string
  prefix?: string


  showYAxisLabel?: boolean
  yAxisLabelColor?: string
  yAxisLabelFontSize?: number
  yAxisLabelFontWeight?: number


  yAxisTitleColor?: string
  yAxisTitleFontSize?: number
  yAxisTitleFontWeight?: number
  yAxisTitleText?: string


    // ------- x axis ticks -------
  showYaxisTicks?: boolean
  yAxisTicksColor?: string
  yAxisTicksHeight?: number

  // ------- x axis border -------
  showYaxisBorder?: boolean
  yAxisBorderColor?: string
  yAxisBorderHeight?: number
}

type Props = {
  value: ValueYaxis[]
  size?: SizeType
  columns: any[]

  // eslint-disable-next-line no-unused-vars
  onChange?: (value: ValueYaxis[]) => void

}


const Box = styled.div`

/* &:hover {
  .delete-co-icon {
    display: block;

  }
}
   */
  .delete-co-icon {
    cursor: pointer;
    /* display: none; */
    position: absolute;
    top: -25px;
    right: 15px

  }

`

const YAxisInput = (props: Props) => {

  const { value, onChange, columns } = props

  const options = React.useMemo(() => {
    return columns.map((it) => ({ value: it.headerText ?? it.field, label: it.headerText ?? it.field }))

  }, [columns])

  return (

    <div>
      <div className="d-flex flex-column">
        {value.map((item, index) => {

          return (

            <Box className="px-1 pt-25" key={index} style={{ position: 'relative' }}>

              <h5 className="fw-bolder text-center mb-1">Y-axis {index + 1}</h5>


              <div className="d-flex flex-column gap-1">

                {/* Series Name  */}
                <div className="d-flex justify-content-between">
                  <label htmlFor="" style={{ minWidth: 150 }}>Series Name</label>
                  <Select
                    style={{ width: '100%' }}
                    value={item.seriesName}

                    options={options}

                    onChange={(val) => {

                      const newValue = [...value]

                      newValue[index].seriesName = val

                      onChange?.(newValue)

                    }}
                  />
                </div>

                {/* group  */}

                <div className="d-flex justify-content-between">
                  <label htmlFor="" style={{ minWidth: 150 }}>group</label>
                  <Input

                    value={item.group}

                    onChange={(e) => {

                      const newValue = [...value]

                      newValue[index].group = e.target.value

                      onChange?.(newValue)

                    }}

                  />
                </div>

                {/* Show  */}

                <div className="d-flex justify-content-between">
                  <label htmlFor="" style={{ minWidth: 150 }}>Show</label>

                  <Switch
                    checked={item.show !== false}
                    onChange={(val) => {
                      const newValue = [...value]

                      newValue[index].show = val
                      onChange?.(newValue)

                    }}

                  />

                </div>

                {/* opposite  */}

                <div className="d-flex justify-content-between">
                  <label htmlFor="" style={{ minWidth: 150 }}>Opposite</label>

                  <Switch
                    checked={!!item.opposite}
                    onChange={(val) => {
                      const newValue = [...value]

                      newValue[index].opposite = val
                      onChange?.(newValue)

                    }}

                  />

                </div>

                {/* Step Size  */}
                <div className="d-flex justify-content-between">
                  <label htmlFor="" style={{ minWidth: 150 }}>Step Size</label>

                  <InputNumber
                    style={{ width: 250 }}
                    // value={item.stepSize}
                    defaultValue={item.stepSize}
                    onBlur={(e) => {
                      const newValue = [...value]
                      newValue[index].stepSize = Number(e.target.value)
                      onChange?.(newValue)
                    }}
                    changeOnWheel={true}
                    min={0}
                  />
                </div>

                {/* Lowest Val  */}
                <div className="d-flex justify-content-between">
                  <label htmlFor="" style={{ minWidth: 150 }}>Lowest Val</label>

                  <InputNumber
                    style={{ width: 250 }}
                    defaultValue={item.min}
                    onBlur={(e) => {

                      console.log('e.target.value', e)
                      const newValue = [...value]
                      newValue[index].min = e.target.value === '' ? undefined : Number(e.target.value)
                      onChange?.(newValue)
                    }}

                    changeOnWheel={true}
                    placeholder={'Min'}

                  />
                </div>


                {/* Highest Val  */}
                <div className="d-flex justify-content-between">
                  <label htmlFor="" style={{ minWidth: 150 }}>Highest Val</label>

                  <InputNumber
                    style={{ width: 250 }}
                    defaultValue={item.max}
                    onBlur={(e) => {
                      const newValue = [...value]
                      newValue[index].max = Number(e.target.value)
                      onChange?.(newValue)
                    }}

                    changeOnWheel={true}
                    placeholder={'Max'}

                  />
                </div>


              </div>


              <p className="text-center mb-50 mt-1">--Format--</p>

              <div className="">
                <Row className="">
                  <Col xs={6}>
                    <div className="mb-1">

                      <label style={{ minWidth: 100 }}>Thousand Separator</label>

                      <Input

                        value={item.thousandSeparator}

                        onChange={(e) => {

                          const newValue = [...value]

                          newValue[index].thousandSeparator = e.target.value

                          onChange?.(newValue)

                        }}

                      />

                    </div>
                  </Col>

                  <Col xs={6}>
                    <div className="mb-1">

                      <label style={{ minWidth: 100 }}>Decimal Separator</label>

                      <Input

                        value={item.decimalSeparator}

                        onChange={(e) => {

                          const newValue = [...value]

                          newValue[index].decimalSeparator = e.target.value

                          onChange?.(newValue)

                        }}

                      />

                    </div>
                  </Col>

                  <Col xs={6}>
                    <div className="mb-1">

                      <label style={{ minWidth: 100 }}>Prefix</label>

                      <Input

                        value={item.prefix}

                        onChange={(e) => {

                          const newValue = [...value]

                          newValue[index].prefix = e.target.value

                          onChange?.(newValue)

                        }}

                      />

                    </div>
                  </Col>

                  <Col xs={6}>
                    <div className="mb-1">

                      <label style={{ minWidth: 100 }}>Suffix</label>

                      <Input

                        value={item.suffix}

                        onChange={(e) => {

                          const newValue = [...value]

                          newValue[index].suffix = e.target.value

                          onChange?.(newValue)

                        }}

                      />

                    </div>
                  </Col>


                </Row>
              </div>


              {/* -------------------- */}

              <Collapse
                className="collapse-chart mb-1"
                items={[
                  {
                    key: 'y-axis-label',
                    label: 'Y-axis label',
                    children: (
                      <div >
                        <div className="d-flex flex-column gap-1 pe-1">


                          {/* show label */}
                          <div className="d-flex justify-content-between">
                            <label htmlFor="">Show labels</label>
                            <Switch
                              // checked={!!item.showYAxisLabel}
                              checked={item.showYAxisLabel !== false}
                              onChange={(val) => {
                                const newValue = [...value]

                                newValue[index].showYAxisLabel = val
                                onChange?.(newValue)

                              }}

                            />

                          </div>

                          {/* Labels Color */}
                          <div className="d-flex justify-content-between">
                            <label htmlFor="">Labels Color</label>
                            <ColorPicker
                              value={item.yAxisLabelColor ?? '#000000'}
                              size={'middle'}
                              onChangeComplete={(newColor) => {

                                const val = newColor.toHexString() as any

                                const newValue = [...value]

                                newValue[index].yAxisLabelColor = val
                                onChange?.(newValue)

                              }}
                            />

                          </div>

                          {/* Labels Font Size */}
                          <div className="">
                            <label htmlFor="">Font Size</label>
                            <Slider
                              value={item.yAxisLabelFontSize ?? 12}
                              onChange={(val) => {
                                const newValue = [...value]
                                newValue[index].yAxisLabelFontSize = val
                                onChange?.(newValue)

                              }}
                              min={8}
                              max={46}
                              styles={{
                                track: {
                                  background: '#3675e4'
                                }
                              }}
                              step={1}
                            />

                          </div>

                          {/* Labels Font Weight */}
                          <div className="">
                            <label htmlFor="">Font Weight</label>
                            <Slider
                              value={item.yAxisLabelFontWeight ?? 400}
                              onChange={(val) => {
                                const newValue = [...value]
                                newValue[index].yAxisLabelFontWeight = val
                                onChange?.(newValue)

                              }}
                              min={200}
                              max={900}
                              styles={{
                                track: {
                                  background: '#3675e4'
                                }
                              }}
                              step={100}
                            />

                          </div>

                        </div>

                      </div>

                    )
                  }


                ]}
                style={{ borderRadius: 0 }}

              />

              <Collapse
                className="collapse-chart mb-1"
                items={[
                  {
                    key: 'y-axis-title',
                    label: 'Y-axis title',
                    children: (
                      <div>

                        <div className="d-flex flex-column gap-1 pe-1">

                          {/* Title Text  */}
                          <div className="d-flex justify-content-between">
                            <label htmlFor="" style={{ minWidth: 150 }}>Title Text</label>
                            <Input

                              value={item.yAxisTitleText}
                              placeholder="Enter Y-axis title"

                              onChange={(e) => {

                                const newValue = [...value]

                                newValue[index].yAxisTitleText = e.target.value

                                onChange?.(newValue)

                              }}


                            />

                          </div>

                          {/* Title Color  */}
                          <div className="d-flex justify-content-between">
                            <label htmlFor="">Title Color</label>
                            <ColorPicker
                              value={item.yAxisTitleColor ?? '#000000'}
                              size={'middle'}
                              onChangeComplete={(newColor) => {

                                const val = newColor.toHexString() as any

                                const newValue = [...value]

                                newValue[index].yAxisTitleColor = val
                                onChange?.(newValue)

                              }}
                            />

                          </div>

                          {/* Title Font Size  */}
                          <div className="">
                            <label htmlFor="">Title Font Size</label>
                            
                            <Slider
                              value={item.yAxisTitleFontSize ?? 12}
                              onChange={(val) => {
                                const newValue = [...value]
                                newValue[index].yAxisTitleFontSize = val
                                onChange?.(newValue)

                              }}
                              min={8}
                              max={46}
                              styles={{
                                track: {
                                  background: '#3675e4'
                                }
                              }}
                              step={1}
                            />
                          </div>

                          {/* Title Font Weight  */}
                          <div className="">
                            <label htmlFor="">Font Weight</label>
                            
                            <Slider
                              value={item.yAxisTitleFontWeight ?? 400}
                              onChange={(val) => {
                                const newValue = [...value]
                                newValue[index].yAxisTitleFontWeight = val
                                onChange?.(newValue)

                              }}
                              min={200}
                              max={900}
                              styles={{
                                track: {
                                  background: '#3675e4'
                                }
                              }}
                              step={100}
                            />
                          </div>


                        </div>

                      </div>
                    )
                  }

                ]}
                style={{ borderRadius: 0 }}

              />

              <Collapse
                style={{ borderRadius: 0 }}
                className="collapse-chart mb-1"
                items={[
                  {
                    key: 'y-axis-ticks',
                    label: 'Axis ticks',
                    children: (
                      <div>

                        <div className="d-flex flex-column gap-1 pe-1">
                        
                          {/* show ticks */}
                          <div className="d-flex justify-content-between">
                            <label htmlFor="">Show</label>
                            
                            <Switch
                              checked={!!item.showYaxisTicks}
                              onChange={(val) => {
                                const newValue = [...value]

                                newValue[index].showYaxisTicks = val
                                onChange?.(newValue)

                              }}
                            />

                          </div>
                        
                          {/* ticks Color  */}
                          <div className="d-flex justify-content-between">
                            <label htmlFor="">Ticks Color</label>
                            <ColorPicker
                              value={item.yAxisTicksColor ?? '#90a4ae'}
                              size={'middle'}
                              onChangeComplete={(newColor) => {

                                const val = newColor.toHexString() as any

                                const newValue = [...value]

                                newValue[index].yAxisTicksColor = val
                                onChange?.(newValue)

                              }}
                            />
                        
                          </div>
                        
                          {/* Height  */}
                          <div className="">
                            <label htmlFor="">Height</label>
                            <Slider
                        
                              value={item.yAxisTicksHeight ?? 6}
                                                      
                              onChange={(val) => {
                                const newValue = [...value]
                                newValue[index].yAxisTicksHeight = val
                                onChange?.(newValue)

                              }}
                              min={0}
                              max={20}
                              styles={{
                                track: {
                                  background: '#3675e4'
                                }
                              }}
                                                          
                              step={1}
                                                        
                            />
                        
                          </div>
                        
                        
                        </div>

                      </div>
                    )
                  }

                ]}
               

              />

              <Collapse
                style={{ borderRadius: 0 }}
                className="collapse-chart mb-1"
                items={[
                  {
                    key: 'y-axis-border',
                    label: 'Axis border',
                    children: (
                      <div>
                        <div className="d-flex flex-column gap-1 pe-1">

                          {/* show Border */}
                          <div className="d-flex justify-content-between">
                            <label htmlFor="">Show</label>
                            <Switch
                              checked={!!item.showYaxisBorder}
                              onChange={(val) => {
                                const newValue = [...value]

                                newValue[index].showYaxisBorder = val
                                onChange?.(newValue)

                              }}
                            />

                          </div>

                          {/* Border Color  */}
                          <div className="d-flex justify-content-between">
                            <label htmlFor="">Border Color</label>
                            <ColorPicker
                              value={item.yAxisBorderColor ?? '#90a4ae'}
                              size={'middle'}
                              onChangeComplete={(newColor) => {

                                const val = newColor.toHexString() as any

                                const newValue = [...value]

                                newValue[index].yAxisBorderColor = val
                                onChange?.(newValue)

                              }}
                            />

                          </div>

                          {/* Height  */}
                          <div className="">
                            <label htmlFor="">Height</label>
                            <Slider
                        
                              value={item.yAxisBorderHeight ?? 6}
                                                      
                              onChange={(val) => {
                                const newValue = [...value]
                                newValue[index].yAxisBorderHeight = val
                                onChange?.(newValue)

                              }}
                              min={0}
                              max={20}
                              styles={{
                                track: {
                                  background: '#3675e4'
                                }
                              }}
                                                          
                              step={1}
                                                        
                            />
                        
                          </div>
                        </div>
                      </div>
                    )
                  }

                ]}
               

              />

              {index !== value.length - 1 && (
                <hr />
              )}


            </Box>


          )

        })}


        {/* <Button
          outline
          color="primary"
          onClick={() => {
            const newCreate = { text: '', opposite: false }
            const newValue = [...value, newCreate]
            onChange?.(newValue)

          }}
        >
          <Plus fontSize={16} /> <span>YAxis</span>
        </Button> */}

      </div>


    </div>

  )
}

export default YAxisInput