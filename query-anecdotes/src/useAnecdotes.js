import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { getAnecdotes, createNew, updateAnecdoteRequest } from './requests'
import { useNotify } from './hooks/useNotify'

export const useAnecdotes = () => {
  const { notify } = useNotify()

  const queryClient = useQueryClient()

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    refetchOnWindowFocus: false,
    retry: false,
  })

  const newAnecdoteMutation = useMutation({
    mutationFn: createNew,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
    },
    onError: () => {
      notify(`too short anecdote, must have length 5 or more`)
    },
  })

  const updateAnecdoteMutation = useMutation({
    mutationFn: updateAnecdoteRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
    },
  })

  return {
    isPending: result.isPending,
    isError: result.isError,
    anecdotes: result.data,
    createAnecdote: (content) => newAnecdoteMutation.mutate({ content, votes: 0 }),
    updateAnecdote: (anecdote) => updateAnecdoteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 }),
  }
}
