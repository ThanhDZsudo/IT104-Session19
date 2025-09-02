import { useState, useRef, useEffect } from 'react'

export default function RenderCount() {
  const [value, setValue] = useState("")
  const renderCount = useRef(0)

  useEffect(() => {
    renderCount.current += 1;
  })

  return (
    <div>
      <h1>Component Render Counter</h1>
      <label htmlFor="">Input: </label><input type="text" onChange={(e) => setValue(e.target.value)} />
      <p>Component đã render: {renderCount.current} lần</p>
    </div>
  )
}
