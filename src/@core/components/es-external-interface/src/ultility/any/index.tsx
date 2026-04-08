import { MessageSquare } from "becoxy-icons"
import { Badge } from "reactstrap"
import React from "react"

export const currentProcessTemplate = (props: any, t: any) => {
  return (
    <div
      className="process-template"
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%'
      }}
    >
      {props.rowData.numberOfComments > 0 && 
      <div
        style={{
          position: 'relative',
          marginRight: '10px',
          flexShrink: 0
        }}
      >
        <MessageSquare color={'#000'} fontSize={18} /> 
        <Badge pill color='danger' 
          style={{
            position: 'absolute',
            top: '-4px',
            right: '-8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            lineHeight: '14px',
            minWidth: '14px',
            height: '14px',
            padding: '0 4px'
          }}>
          {props.rowData.numberOfComments > 99 ? "99+" : props.rowData.numberOfComments}
        </Badge> 
      </div>}
      <span
        style={{
          whiteSpace: 'nowrap', 
          overflow: 'hidden', 
          textOverflow: 'ellipsis', 
          lineHeight: '1em',
          flex: 1 
        }}
        // title= {`${t(props.rowData?.currentProcess)} ${(props.rowData?.currentProcessCode !== "Handle" && props.rowData?.approver) ? `(${props.rowData.approver})` : ""}`}
      >
        {`${t(props.rowData?.currentProcess)} ${(props.rowData?.currentProcessCode !== "Handle" && props.rowData?.approver) ? `(${props.rowData.approver})` : ""}`}
      </span>   
    </div>
  )
}
