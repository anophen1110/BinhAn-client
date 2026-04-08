import React, {Fragment, useCallback, useEffect, useState} from 'react'
import ReactFlow, {
  addEdge,
  useEdgesState,
  ReactFlowProvider,
  useStoreApi,
  MarkerType,
  useNodesState
} from 'reactflow'

import 'reactflow/dist/style.css'
import './style.scss'
import CustomConnectionLine from "./line"

import ProcessNode from "./nodes/ProcessNode"
import MultiTargetNode from "./nodes/MultiTargetNode"

import {initialEdges, initialNodes} from './node'
import CustomEdgeLabel from "./edges/CustomEdgsLabel"
import FloatingEdge from "./edges/FloatEdge"

const nodeTypes: any = {
  processNode : ProcessNode,
  multiTargetNode : MultiTargetNode
}

const edgeTypes = {
  customEdgeLabel: CustomEdgeLabel,
  floatingEdge: FloatingEdge
}

const defaultEdgeOptions = {
  style: { strokeWidth: 1, stroke: '#c4c4c4' },
  type: 'step',
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: '#c4c4c4'
  }
}

const connectionLineStyle = { stroke: '#c4c4c4' }

const Flow = () => {
  const getWindowSize = () => {
    const { innerWidth, innerHeight } = window
    return { innerWidth, innerHeight }
  }
  const [windowSize, setWindowSize] = useState(getWindowSize())

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize(getWindowSize())
    }
    window.addEventListener('resize', handleWindowResize)
    return () => {
      window.removeEventListener('resize', handleWindowResize)
    }
  }, [])

  const store = useStoreApi()

  const reactFlow = store.getState()

  const defaultViewport = {
    x: 0,
    y: reactFlow.height / 2,
    zoom : 1.5
  }

  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)

  useEffect(() => {

  }, [setNodes])

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges])


  const onNodeClick = useCallback((_: any, node: any) => {
    console.log('node', node)
  }, [])


  return (
    <Fragment>
      <div style={{display: 'flex', width: '100%', height: windowSize.innerHeight - 200}}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          draggable={true}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          connectionLineComponent={CustomConnectionLine}
          connectionLineStyle={connectionLineStyle}
          defaultEdgeOptions={defaultEdgeOptions}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodeClick={onNodeClick}
          // onEdgeClick={onEdgeClick}
          panOnScroll={false}
          nodesDraggable={true}
          panOnDrag={true}
          elementsSelectable={false}
          minZoom={0.1}
          maxZoom={3}
          defaultViewport={defaultViewport}
          fitViewOptions={{
            minZoom: 0.1,
            maxZoom: 1.5
          }}
          fitView
        >
        </ReactFlow>
      </div>
    </Fragment>

  )
}

export default () => (
  <ReactFlowProvider>
    <Flow />
  </ReactFlowProvider>
)
