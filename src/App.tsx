import React, { Suspense } from 'react'
import { L10n, setCulture, loadCldr } from '@syncfusion/ej2-base'
// ** Router Import
import Router from './router/Router'

const App = () => {
  const lang = window.localStorage.getItem('i18nextLng') ?? 'vi'

  loadCldr(
    require(`@src/assets/cldr-data/main/${lang}/ca-gregorian.json`),
    require(`@src/assets/cldr-data/main/${lang}/numbers.json`),
    require(`@src/assets/cldr-data/main/${lang}/timeZoneNames.json`),
    require("@src/assets/supplemental/numberingSystems.json")
  )
  L10n.load(require(`@public/assets/data/locales/${lang}.json`))
  setCulture(lang)
  return (
    <Suspense fallback={null}>
      <Router />
    </Suspense>
  )
}

export default App
