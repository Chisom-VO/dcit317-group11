// Low-bandwidth mode: when ON, the app should
//   - download the compressed copy of each PDF instead of the original
//   - skip previews/thumbnails and other heavy images
// The choice is saved in the browser so it stays on between visits.
// Use it with:  const { lowBandwidth, setLowBandwidth } = useLowBandwidth()
import { createContext, useContext, useEffect, useState } from 'react'

const LowBandwidthContext = createContext(null)
const STORAGE_KEY = 'campushub.lowBandwidth'

export function LowBandwidthProvider({ children }) {
  const [lowBandwidth, setLowBandwidth] = useState(
    () => localStorage.getItem(STORAGE_KEY) === 'true',
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(lowBandwidth))
  }, [lowBandwidth])

  return (
    <LowBandwidthContext.Provider value={{ lowBandwidth, setLowBandwidth }}>
      {children}
    </LowBandwidthContext.Provider>
  )
}

export function useLowBandwidth() {
  return useContext(LowBandwidthContext)
}
