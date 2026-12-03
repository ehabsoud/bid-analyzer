import { useEffect, useState } from 'react'
import './App.css'

type ApiStatus = 'checking' | 'ok' | 'error'

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking')

  useEffect(() => {
    // Goes through the Vite proxy to the backend's /health endpoint.
    fetch('/health')
      .then((response) => setApiStatus(response.ok ? 'ok' : 'error'))
      .catch(() => setApiStatus('error'))
  }, [])

  return (
    <main>
      <h1>Offertanalys</h1>
      <p>
        Backend:{' '}
        {apiStatus === 'checking' && 'kontrollerar...'}
        {apiStatus === 'ok' && 'ansluten'}
        {apiStatus === 'error' && 'går inte att nå'}
      </p>
    </main>
  )
}

export default App
