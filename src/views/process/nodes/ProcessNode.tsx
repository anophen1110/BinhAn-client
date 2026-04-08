import React, {Fragment, memo} from 'react'
import { Handle, Position } from 'reactflow'
import * as Icon from  'becoxy-icons'

export default memo(({ data, isConnectable }: any) => {
  // @ts-ignore
  const IconTag = data.icon ? Icon[data.icon.name] : <></>
  return (
    <Fragment>
      {data.targetPosition && (
        <Handle
          className='custom-handle'
          type="target"
          position={data.targetPosition ? data.targetPosition : Position.Right}
          style={{ background: '#555' }}
          onConnect={(params) => console.log('handle onConnect', params)}
          isConnectable={isConnectable}
        />
      )}

      <div className='custom-content'>
        {data.icon && (
          <IconTag className={'me-50'} fontSize={data.icon.size ? data.icon.size : 32} color={data.icon.color} />
        )}
        {data.title}
      </div>
      <Handle
        className='custom-handle'
        type="source"
        position={data.sourcePosition ? data.sourcePosition  : Position.Bottom}
        style={{ background: '#555' }}
        isConnectable={isConnectable}
      />
    </Fragment>
  )
})
