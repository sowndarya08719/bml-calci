import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Calci from "./Calci"
import Result from "./Result"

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