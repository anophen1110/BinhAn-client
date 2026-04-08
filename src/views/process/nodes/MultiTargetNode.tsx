import React, {Fragment, memo} from 'react'
import { Handle, Position } from 'reactflow'
import * as Icon from  'becoxy-icons'

export default memo(({ data, isConnectable }: any) => {
  // @ts-ignore
  const IconTag = data.icon ? Icon[data.icon.name] : <></>
  return (
    <Fragment>

      {/*<Handle*/}
      {/*  className='custom-handle'*/}
      {/*  type="target"*/}
      {/*  id='tg-a'*/}
      {/*  position={data.targetPosition ? data.targetPosition  : Position.Left}*/}
      {/*  style={{ background: '#555' }}*/}
      {/*  onConnect={(params) => console.log('handle onConnect', params)}*/}
      {/*  isConnectable={isConnectable}*/}
      {/*/>*/}

      {data && data.targets && (
        data.targets.map((it: any, index: number) => {
          return (
            <Handle
              key={index}
              className='custom-handle'
              type="target"
              id={it.id}
              // @ts-ignore
              position={it.targetPosition ? it.targetPosition  : Position.Left}
              style={{...it.style, background: '#555' }}
              onConnect={(params) => console.log('handle onConnect', params)}
              isConnectable={isConnectable}
            />
          )
        })

      )}

      <div className='custom-content'>
        {data.icon && (
          <IconTag className={'me-50'} fontSize={data.icon.size ? data.icon.size : 32} color={data.icon.color} />
        )}
        <span> {data.title}</span>
      </div>

      {data && data.sources && (
        data.sources.map((it: any, index: number) => {
          return (
            <Handle
              key={index}
              className='custom-handle'
              type="source"
              id={it.id}
              position={it.sourcePosition ? it.sourcePosition  : Position.Bottom}
              style={{...it.style, background: '#555' }}
              onConnect={(params) => console.log('handle onConnect', params)}
              isConnectable={isConnectable}
            />
          )
        })

      )}


    </Fragment>
  )
})
