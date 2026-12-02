import { it, beforeEach, describe, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdoteService', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

import useAnecdoteStore, { useAnecdotes, useAnecdotesActions } from './store'
import anecdoteService from './services/anecdoteService'

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks()
})

describe('useAnecdoteActions', () => {
  it('initialize loads anecdotes from service', async () => {
    const mockAnecdotes = [{ id: 1, content: 'Testing is cool!', votes: 0 }]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result: actionResult } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await actionResult.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current).toEqual(mockAnecdotes)
  })

  it('receives anecdotes sorted by votes', async () => {
    const mockAnecdotes = [
      { id: 1, content: 'First', votes: 2 },
      { id: 2, content: 'Second', votes: 10 },
    ]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result: actionResult } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await actionResult.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current).toEqual([
      { id: 2, content: 'Second', votes: 10 },
      { id: 1, content: 'First', votes: 2 },
    ])
  })

  it('receives properly filtered list of anecdotes', async () => {
    const mockAnecdotes = [
      { id: 1, content: 'React is cool!', votes: 0 },
      { id: 2, content: 'Zustand for us!', votes: 0 },
    ]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result: actionResult } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await actionResult.current.initialize()
    })

    await act(async () => {
      actionResult.current.setFilter('react')
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())

    expect(anecdotesResult.current).toHaveLength(1)
    expect(anecdotesResult.current).toEqual([{ id: 1, content: 'React is cool!', votes: 0 }])
  })

  it('properly increases number of votes', async () => {
    const mockAnecdotes = [{ id: 1, content: 'This is cool!', votes: 0 }]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const updatedAnecdote = { id: 1, content: 'This is cool!', votes: 1 }
    anecdoteService.update.mockResolvedValue(updatedAnecdote)

    const { result: actionResult } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await actionResult.current.initialize()
    })

    await act(async () => {
      await actionResult.current.vote(1)
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current).toEqual([updatedAnecdote])
  })
})
