import { useState, useEffect, useCallback, useRef } from 'react'

const SUBGRAPH_URL =
  'https://api.studio.thegraph.com/query/69521/open-claw/v0.0.1'

const QUERY = `
query MyQuery {
  betPlaceds {
    amount
    bettor
    id
    totalPool
  }
}
`

const POLL_INTERVAL_MS = 30_000

function formatUsdc(raw) {
  const n = Number(BigInt(raw)) / 1e6
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function shortAddress(addr) {
  if (!addr) return ''
  return addr.slice(0, 6) + '…' + addr.slice(-4)
}

function aggregatebettors(rows) {
  if (!rows.length) return { bets: [] }

  const totalRaw = BigInt(rows[0].totalPool)

  const bets = rows.map(row => {
    const raw = BigInt(row.amount)
    const share = totalRaw > 0n ? Number((raw * 100n) / totalRaw) : 0

    return {
      id: row.id,
      address: row.bettor,
      short: shortAddress(row.bettor),
      raw,
      formatted: formatUsdc(raw),
      share,
    }
  }).sort((a, b) => Number(b.raw - a.raw)) // Sort by amount descending

  console.log("Aggregated bets", bets)

  return { bets }
}

export function useBettingPool() {
  const [state, setState] = useState({
    bettors: [],
    totalPool: { raw: 0n, formatted: '0.00' },
    loading: true,
    error: null,
  })

  const abortRef = useRef(null)
  const [epoch, setEpoch] = useState(0)
  const refresh = useCallback(() => setEpoch(e => e + 1), [])

  const fetchFromGraph = useCallback(async () => {
    // if (abortRef.current) abortRef.current.abort()
    // const controller = new AbortController()
    // abortRef.current = controller

    try {
      const res = await fetch(SUBGRAPH_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: QUERY }),
      })
      console.log('GraphQL response', res)

      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`)

      const json = await res.json()

      if (json.errors?.length) {
        throw new Error(json.errors.map(e => e.message).join('; '))
      }

      const rows = json.data?.betPlaceds ?? []
      const bettors = aggregatebettors(rows)
      console.log('Fetched rows', bettors)
      const totalPoolRaw = rows.length ? BigInt(rows[0].totalPool) : 0n
      const totalPool = { raw: totalPoolRaw, formatted: formatUsdc(totalPoolRaw) }

      console.log('Aggregated data', { bettors, totalPool })

      setState({ bettors, totalPool, loading: false, error: null })
    } catch (err) {
      if (err.name === 'AbortError') return
      setState(s => ({ ...s, loading: false, error: err.message || 'Failed to fetch from subgraph' }))
    }
  }, [])

  useEffect(() => {
    setState(s => ({ ...s, loading: true, error: null }))
    fetchFromGraph()
    const timer = setInterval(fetchFromGraph, POLL_INTERVAL_MS)
    return () => {
      clearInterval(timer)
      // if (abortRef.current) abortRef.current.abort()
    }
  }, [fetchFromGraph, epoch])

  return { ...state, refresh }
}