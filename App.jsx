import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Calci from './component/Calci'
import Result from './component/Result'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Calci />} />

        
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App