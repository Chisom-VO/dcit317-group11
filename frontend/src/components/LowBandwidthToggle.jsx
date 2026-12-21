import { useLowBandwidth } from '../context/LowBandwidthContext.jsx'

export default function LowBandwidthToggle() {
  const { lowBandwidth, setLowBandwidth } = useLowBandwidth()
  return (
    <label title="Use smaller, compressed files to save data">
      <input
        type="checkbox"
        checked={lowBandwidth}
        onChange={(e) => setLowBandwidth(e.target.checked)}
      />{' '}
      Data saver
    </label>
  )
}
