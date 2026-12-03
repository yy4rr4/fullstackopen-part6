import { useAnecdotes } from '../useAnecdotes'
import { useNotify } from '../hooks/useNotify'

const AnecdoteForm = () => {
  const { createAnecdote } = useAnecdotes()
  const { notify } = useNotify()

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.reset()
    createAnecdote(content)
    notify(`anecdote '${content}' is created`)
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
