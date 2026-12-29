import { useEffect, useState } from 'react'

function App(): React.JSX.Element {
  const [status, setStatus] = useState('Connecting to NOVA...')
  const [error, setError] = useState('')

  useEffect(() => {
    if (typeof window.nova === 'undefined') {
      setStatus(
        'Web preview is running. Desktop system features require the NOVA OS application.'
      )
      return
    }

    window.nova
      .getAppStatus()
      .then(setStatus)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Connection failed')
        setStatus('Connection failed')
      })
  }, [])

  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>NOVA OS</h1>
      <p>AI Desktop Assistant</p>

      <h2>System Status</h2>
      <p>{status}</p>

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </main>
  )
}

export default App