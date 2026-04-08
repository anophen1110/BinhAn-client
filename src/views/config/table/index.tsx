import { useAbility } from "@casl/react"
import TableConfigPage from "@components/es-external-interface/src/component/table_configs"
import NotPermission from "@components/not-permission"
import { userAction, userSubject } from "@src/configs/acl/ability"
import initAbility from "@src/configs/acl/initialAbility"
import { useConfig } from "@src/redux/po/config/hook"
import { AbilityContext, CanPer } from "@src/utility/context/Can"
import { getOption } from "@src/utility/stores/getOption"

const Index = () => {
  return <TableConfigPage
    userAction={userAction}
    userSubject={userSubject}
    AbilityContext={AbilityContext}
    NotPermission={NotPermission}
    useAbility={useAbility}
    CanPer={CanPer}
    getOption={getOption}
    initAbility={initAbility}
    useConfig={useConfig}
  />
}
export default Index