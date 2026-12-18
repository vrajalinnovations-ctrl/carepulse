import { useState } from 'react'
import AppRoutes from './routes/app-routes'
import InitialLoader from './components/common/initial-loader'

const App = () => {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      <InitialLoader isLoading={isLoading} onComplete={() => setIsLoading(false)} />
      <AppRoutes />
    </>
  )
}

export default App
