import { useState } from 'react'
import AppRoutes from './routes/approutes'
import InitialLoader from './components/common/initialloader'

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
