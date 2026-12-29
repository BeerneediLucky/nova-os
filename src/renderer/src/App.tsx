
import { useEffect, useState, type FormEvent } from 'react'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

function App(): React.JSX.Element {
  const [status, setStatus] = useState('Connecting...')
  const [messages, setMessages] = useState<Message[]>([])
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!window.nova) {
      setStatus('Web preview — desktop app required for AI features')
      return
    }

    window.nova.getAppStatus()
      .then(setStatus)
      .catch(() => setStatus('Desktop connection unavailable'))
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const question = prompt.trim()
    if (!question || loading) return

    if (!window.nova) {
      setError('Please use the NOVA OS desktop application to access Sarvam AI.')
      return
    }

    setPrompt('')
    setError('')
    setMessages((previous) => [
      ...previous,
      { role: 'user', content: question }
    ])
    setLoading(true)

    try {
      const answer = await window.nova.askSarvam(question)

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', content: answer }
      ])
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      style={{
        maxWidth: '850px',
        margin: '0 auto',
        padding: '32px 20px',
        fontFamily: 'Arial, sans-serif'
      }}
    >
      <header>
        <h1>NOVA OS</h1>
        <p>Your AI desktop assistant</p>
        <small>{status}</small>
      </header>

      <hr />

      <section
        aria-live="polite"
        style={{
          minHeight: '300px',
          padding: '20px 0'
        }}
      >
        {messages.length === 0 && (
          <div>
            <h2>How can I help you?</h2>
            <p>Ask NOVA anything. Your request will be processed by Sarvam AI.</p>
          </div>
        )}

        {messages.map((message, index) => (
          <article
            key={index}
            style={{
              marginBottom: '20px',
              padding: '14px',
              borderRadius: '10px',
              background: message.role === 'user' ? '#e8f0fe' : '#f1f1f1',
              color: '#171717'
            }}
          >
            <strong>
              {message.role === 'user' ? 'You' : 'NOVA AI'}
            </strong>
            <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
              {message.content}
            </p>
          </article>
        ))}

        {loading && <p> NОVA is thinking...</p>}
        {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}
      </section>

      <form onSubmit={handleSubmit}>
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Ask NOVA something..."
          rows={3}
          maxLength={4000}
          disabled={loading}
          style={{
            boxSizing: 'border-box',
            width: '100%',
            padding: '14px',
            fontSize: '16px',
            borderRadius: '8px'
          }}
        />

        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          style={{
            marginTop: '12px',
            padding: '12px 24px',
            cursor: loading ? 'wait' : 'pointer'
          }}
        >
          {loading ? 'Thinking...' : 'Ask NOVA'}
        </button>
      </form>

      <footer style={{ marginTop: '24px' }}>
        <small>Powered by Sarvam AI</small>
      </footer>
    </main>
  )
}

export default App
