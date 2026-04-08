import {MarkerType, Node, Position} from 'reactflow'
import {nodeStyle} from "./NodeStyle"

console.log('Position', Position)

export const nodeDefaults = {
  sourcePosition: Position.Right,
  targetPosition: Position.Left
}

interface ISources {
  id: string
  sourcePosition: Position
  style?: any
}

interface ITarget {
  id: string
  targetPosition: Position
  style?: any
}

export type INodeData = {
  value: string
  title?: string
  url?: string
  targetPosition?: Position | null
  sourcePosition?: Position | null
  isMultiSource?: boolean
  isMultiTarget?: boolean
  sources?: ISources[]
  targets?: ITarget[]
}

type ICustomNode = Node & {
  data: INodeData
}

const initialNodes: ICustomNode[] = [
  {
    ...nodeDefaults,
    id: '1',
    position: { x: 0, y: 0 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Tạo bảng giá NCC',
      url: '#',
      targetPosition: null,
      sourcePosition: Position.Right
    },
    style: nodeStyle.processNode
  },
  {
    id: '2',
    position: { x: 0, y: 200 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Tạo Nhà cung cấp',
      url: '#',
      targetPosition: Position.Left,
      sourcePosition: Position.Right
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '3',
    position: { x: 300, y: 200 },
    type: 'multiTargetNode',
    data: {
      sources: [
        {
          id: 'sr-3-1',
          sourcePosition: Position.Top
        },
        {
          id: 'sr-3-2',
          sourcePosition: Position.Right
        }
      ],
      targets: [
        {
          id: 'tg-3-1',
          targetPosition: Position.Left
        }
      ],
      value: 'test',
      title: 'Tạo đề nghị mua',
      url: '#'
      // targetPosition: Position.Left
      // sourcePosition: Position.Top
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '4',
    position: { x: 600, y: 200 },
    type: 'multiTargetNode',
    data: {
      value: 'test',
      title: 'Lựa chọn nhà cung cấp',
      url: '#',
      targets: [
        {
          id:'tg-4-1',
          targetPosition: Position.Top,
          style: {
            left: 40
          }
        },
        {
          id:'tg-4-2',
          targetPosition: Position.Left
        },
        {
          id:'tg-4-3',
          targetPosition: Position.Bottom
        }
      ],
      sources: [
        {
          id: 'sr-4-1',
          sourcePosition: Position.Top
        }
      ]
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '5',
    position: { x: 900, y: 200 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Tạo hợp đồng mua',
      sourcePosition: Position.Right,
      url: '#'
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '6',
    position: { x: 1200, y: 200 },
    type: 'multiTargetNode',
    data: {
      isMultiTarget: true,
      isMultiSource: true,
      targets: [
        {
          id: 'tg-6-1',
          targetPosition: Position.Top
        },
        {
          id: 'tg-6-2',
          targetPosition: Position.Top,
          style: {
            left: 70
          }
        },
        {
          id: 'tg-6-3',
          targetPosition: Position.Top,
          style: {
            left: 10
          }
        },
        {
          id: 'tg-6-4',
          targetPosition: Position.Left
        }
      ],
      sources: [
        {
          id:'sr-6-1',
          sourcePosition: Position.Right
        },
        {
          id:'sr-6-2',
          sourcePosition: Position.Bottom,
          style: {
            left: 20
          }
        },
        {
          id:'sr-6-3',
          sourcePosition: Position.Bottom
        }
      ],
      value: 'test',
      title: 'Tạo đơn mua',
      url: '#',
      targetPosition: Position.Top,
      sourcePosition: Position.Right
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },

  {
    id: '7',
    position: { x: 1500, y: 200 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Tạo đề nghị nhập',
      url: '#',
      targetPosition: Position.Left,
      sourcePosition: Position.Right
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '8',
    position: { x: 1500, y: 400 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Tạo đề nghị tạm ứng',
      url: '#',
      targetPosition: Position.Left,
      sourcePosition: Position.Right
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '9',
    position: { x: 1500, y: 600 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Tạo đề nghị thanh toán',
      url: '#',
      targetPosition: Position.Left,
      sourcePosition: Position.Right
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '10',
    position: { x: 1500, y: 800 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Tạo giảm giá mua hàng',
      url: '#',
      targetPosition: Position.Left,
      sourcePosition: null
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '11',
    position: { x: 1500, y: 1000 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Trả lại hàng mua',
      url: '#',
      targetPosition: Position.Left,
      sourcePosition: null
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '12',
    position: { x: 1800, y: 200 },
    type: 'processNode',
    data: {
      value: 'test',
      title: 'Nhập kho hàng hóa',
      url: '#',
      targetPosition: Position.Left,
      sourcePosition: null
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  },
  {
    id: '13',
    position: { x: 1800, y: 400 },
    type: 'multiTargetNode',
    data: {
      value: 'test',
      title: 'Ghi nhận thu chi, thanh toán cho từng đơn',
      url: '#',
      targets: [
        {
          id:'tg-13-1',
          targetPosition: Position.Left
        },
        {
          id:'tg-13-2',
          targetPosition: Position.Bottom,
          style: {left: 20}
        },
        {
          id:'tg-13-3',
          targetPosition: Position.Bottom
        }
      ]
    },
    style: nodeStyle.processNode,
    ...nodeDefaults
  }
]

const initialEdges: any = [
  {
    id: `edge-1`,
    source: `1`,
    sourceHandle: 'right',
    targetHandle: 'tg-4-1',
    updatable: 'target',
    target: `4`,
    // type: 'step',
    // label: 'Áp dụng bảng giá bán và CTKM vào đơn hàng',

    type: 'customEdgeLabel',
    data: {
      startLabel: 'Áp dụng bảng giá bán vào báo giá'
    },
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-2`,
    source: `1`,
    // sourceHandle: 'top',
    targetHandle: 'tg-6-1',
    updatable: 'target',
    target: `6`,
    type: 'step',
    // label: 'Áp dụng bảng giá bán và CTKM vào đơn hàng',

    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-3`,
    source: `2`,
    sourceHandle: 'top',
    updatable: 'target',
    target: '3',
    type: 'step',
    data: {},
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-4`,
    source: '3',
    sourceHandle: 'sr-3-1',
    targetHandle: 'tg-6-2',
    updatable: 'target',
    target: '6',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    },
    markerStart: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-5`,
    source: '3',
    sourceHandle: 'sr-3-2',
    targetHandle: 'tg-4-2',
    updatable: 'target',
    target: '4',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    },
    style: {
      strokeDasharray: '5 5',
      strokeWidth: 1,
      stroke: '#c4c4c4'
    }
  },
  {
    id: `edge-6`,
    source: '4',
    target: '6',
    sourceHandle: 'sr-4-1',
    targetHandle: 'tg-6-3',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    },
    markerStart: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-7`,
    source: '5',
    // sourceHandle: 'right',
    targetHandle: 'tg-6-4',
    updatable: 'target',
    target: '6',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    },
    markerStart: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-8`,
    source: '6',
    sourceHandle: 'sr-6-2',
    targetHandle: 'tg-4-3',
    updatable: 'target',
    target: '4',
    type: 'step',
    label: 'Lựa chọn nhà cung cấp theo lịch sử mua hàng',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-9`,
    source: '6',
    target: '7',
    sourceHandle: 'sr-6-1',
    // targetHandle: 'tg-7-1',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-10`,
    source: '6',
    target: '8',
    sourceHandle: 'sr-6-1',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-11`,
    source: '6',
    target: '9',
    sourceHandle: 'sr-6-1',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-12`,
    source: '6',
    target: '10',
    sourceHandle: 'sr-6-1',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-13`,
    source: '6',
    target: '11',
    sourceHandle: 'sr-6-1',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-14`,
    source: '7',
    target: '12',
    // sourceHandle: 'sr-6-1',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-15`,
    source: '8',
    target: '13',
    sourceHandle: 'right',
    // targetHandle: 'tg-7-1',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-16`,
    source: '9',
    target: '13',
    // sourceHandle: 'right',
    targetHandle: 'tg-13-2',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  },
  {
    id: `edge-17`,
    source: '6',
    target: '13',
    sourceHandle: 'sr-6-3',
    targetHandle: 'tg-13-3',
    updatable: 'target',
    type: 'step',
    markerEnd: {
      type: MarkerType.ArrowClosed
    }
  }
]

export { initialEdges, initialNodes }
