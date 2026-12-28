import { useEffect, useState } from 'react'
import { fetchCatalogue } from './utils/catalogue.js'

/* One fetch of /api/checkout per mount. State is set only inside the promise
 * callbacks (react-hooks/set-state-in-effect is an error in the pre-commit). */
export function useCatalogue() {
  const [state, setState] = useState(() => ({ phase: 'loading', byKey: {} }))
  useEffect(() => {
    let live = true
    fetchCatalogue()
      .then((r) => live && setState(r))
      .catch(() => live && setState({ phase: 'error', byKey: {} }))
    return () => {
      live = false
    }
  }, [])
  return state
}
