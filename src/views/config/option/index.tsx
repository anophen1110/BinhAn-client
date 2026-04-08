import { useAbility } from "@casl/react"
import OptionConfigPage from "@components/es-external-interface/src/component/option_configs"
import NotPermission from "@components/not-permission"
import { userAction, userSubject } from "@src/configs/acl/ability"
import { useConfig } from "@src/redux/po/config/hook"
import { AbilityContext, CanPer } from "@src/utility/context/Can"

const Index = () => {
  return <OptionConfigPage
    AbilityContext={AbilityContext}
    CanPer={CanPer}
    NotPermission={NotPermission}
    useAbility={useAbility}
    useConfig={useConfig}
    userAction={userAction}
    userSubject={userSubject}
  />
}
export default Index