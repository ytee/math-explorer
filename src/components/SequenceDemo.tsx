import { useState } from 'react'

export default function SequenceDemo() {
  const [sequenceType, setSequenceType] = useState<'odd' | 'squares' | 'triangular' | 'powers2'>('odd')
  const [count, setCount] = useState(8)

  const generate = () => {
    const nums: number[] = []
    for (let i = 1; i <= count; i++) {
      if (sequenceType === 'odd') nums.push(2 * i - 1)
      else if (sequenceType === 'squares') nums.push(i * i)
      else if (sequenceType === 'triangular') nums.push((i * (i + 1)) / 2)
      else if (sequenceType === 'powers2') nums.push(Math.pow(2, i - 1))
    }
    return nums
  }

  const sequence = generate()

  return (
    <div className="demo">
      <h4>Interactive Sequence Generator</h4>
      <div className="demo-controls">
        <label>
          Type:
          <select value={sequenceType} onChange={(e) => setSequenceType(e.target.value as any)}>
            <option value="odd">Odd numbers</option>
            <option value="squares">Squares</option>
            <option value="triangular">Triangular</option>
            <option value="powers2">Powers of 2</option>
          </select>
        </label>
        <label>
          How many:
          <input 
            type="number" 
            min={3} 
            max={15} 
            value={count} 
            onChange={(e) => setCount(Number(e.target.value))} 
          />
        </label>
      </div>
      <div className="sequence-display">
        {sequence.map((n, i) => (
          <span key={i} className="seq-num">{n}</span>
        ))}
      </div>
      <p className="demo-note">
        Try changing the type and count. Can you spot the pattern rule?
      </p>
    </div>
  )
}
