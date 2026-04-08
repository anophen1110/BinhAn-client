import { Badge } from "reactstrap"
import { useTranslation } from "react-i18next"
import { useWorkflow } from "../hooks"
import { MessageSquare } from "becoxy-icons"

const deadlineStatusObj: any = {
  NoDeadline: 'light-secondary',
  OnTime: 'light-success',
  AlmostExpired: 'light-warning',
  Overdue: 'light-danger'
}

export const deadlineStatusTemplate = (props: any) => {
  const {t} = useTranslation()
  return (
    <Badge color={deadlineStatusObj[props?.deadlineStatus]} pill>
      {`${t(props?.deadlineStatus)} ${props?.timeLeft ? `(${props.timeLeft} ${(props?.durationUnit)})` : ""}`}
    </Badge>
  )
}
  

export const currentProcessTemplate = (props: any) => {
  const {t} = useTranslation()
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%'
      }}
    >
      {props.numberOfComments > 0 && 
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
          {props.numberOfComments > 99 ? "99+" : props.numberOfComments}
        </Badge> 
      </div>}
      <span
        style={{
          whiteSpace: 'nowrap', 
          overflow: 'hidden', 
          textOverflow: 'ellipsis', 
          flex: 1 
        }}>
        {`${t(props?.currentProcess)} ${(props?.currentProcessCode !== "Handle" && props?.approver) ? `(${props.approver})` : ""}`}
      </span>   
    </div>
  )
}

export const checkHasWorkflow = (code: string) => {
  const {dataWorkflow} = useWorkflow()  
  return dataWorkflow?.items?.some((x: any) => x.code === code)
}


export const columnsWorkflow = (columns: any[], hasWorkflow: boolean): any[] => {
  if (hasWorkflow) {
    const workflowColumn = {
      field: 'currentProcess',
      headerText: "WorkflowProcess",
      visible: true,
      width: 250,
      minWidth: 150,
      maxWidth: 600,
      allowFiltering: false,
      allowSorting: false,
      hideOperator: true,
      template: currentProcessTemplate
    }

    const statusIndex = columns.findIndex((column: any) => column?.field === "status")

    if (statusIndex !== -1) {
      return [
        ...columns.slice(0, statusIndex),
        workflowColumn,
        ...columns.slice(statusIndex)
      ]
    } else {
      return [...columns, workflowColumn]
    }
  }

  return columns
}