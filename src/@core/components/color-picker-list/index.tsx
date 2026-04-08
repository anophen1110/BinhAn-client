import React from "react"

import { ColorPicker, Space } from 'rc-master-ui'
// import { Button } from "reactstrap"
import { Plus, Trash2 } from "becoxy-icons"
import styled from "styled-components"

type SizeType = 'small' | 'middle' | 'large' | undefined;

type Props = {
  value: string[]
  size?: SizeType

  // eslint-disable-next-line no-unused-vars
  onChange?: (value: string[]) => void

}

export const defaultColors: any[] = [
  "#008FFB", // Xanh dương
  "#00E396", // Xanh lá
  "#FEB019", // Vàng cam
  "#FF4560", // Đỏ hồng
  "#775DD0", // Tím
  "#546E7A", // Xanh xám
  "#26A69A", // Xanh ngọc
  "#D10CE8", // Tím hồng
  "#8D5B4C", // Nâu
  "#F86624"  // Cam đậm
]


function getRandomHexColor() {
  const aa = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')
  return `#${aa}`
}

const Box = styled.div`

&:hover {
  .delete-co-icon {
    display: block;

  }
}
  
  .delete-co-icon {
    cursor: pointer;
    display: none;
    position: absolute;
    top: -12px;
    right: -8px

  }

`

const ColorPickerList = (props: Props) => {

  const { value, onChange, size } = props

  return (

    <div>
      <Space style={{ flexWrap: 'wrap' }}>
        {value.map((color, index) => {

          return (

            <Box key={index} style={{ position: 'relative' }}>
              <ColorPicker
                key={index}
                value={color}
                size={size}
                // format="hex"
                onChangeComplete={(newColor) => {

                  const newValue = [...value]

                  newValue[index] = newColor.toHexString() as any

                  onChange?.(newValue)


                }} 
              />

              {value.length > 1 && (
                <span className="delete-co-icon">
                  <span onClick={() => {

                    const newValue = value.filter((it, idx) => idx !== index)
                    onChange?.(newValue)

                  }}>
                    <Trash2 fontSize={12} color="red" />
                  </span>
                </span>
              )}


            </Box>


          )

        })}


        <div

          onClick={() => {

            const newCreate = getRandomHexColor()

            // const newValue = [...value, defaultColors[value.length] ?? '#000000']
            const newValue = [...value, defaultColors[value.length] ?? newCreate]

            onChange?.(newValue)

          }}
        >
          <Plus fontSize={16} />
        </div>

      </Space>


    </div>

  )
}

export default ColorPickerList