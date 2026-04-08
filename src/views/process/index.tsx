import React, {Fragment} from 'react'
import ReactFow from './flow'
import { useAbility } from '@casl/react'
import { AbilityContext } from '@src/utility/context/Can'
import { userAction, userSubject } from '@src/configs/acl/ability'
import NotPermission from '@components/not-permission'

const Process = () => {
  const ability = useAbility(AbilityContext)
  return (
    <Fragment>
      {ability.can(userAction.OPEN, userSubject.Process) ? <ReactFow /> : <NotPermission />}
    </Fragment>
  )
}
export default Process
