import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Calci() {

  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    const h = height / 100
    const result = weight / (h * h)

    let status = ''

    if (result < 18.5) {
      status = 'Underweight'
    } else if (result >= 18.5 && result <= 24.9) {
      status = 'Normal'
    } else if (result >= 25 && result <= 29.9) {
      status = 'Overweight'
    } else {
      status = 'Obese'
    }

    navigate("/result", {
      state: {
        bmi: result.toFixed(2),
        status: status
      }
    })
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>BMI CALCULATOR</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>HEIGHT (cm)</label><br />
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>WEIGHT (kg)</label><br />
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">
          Calculate
        </button>
      </form>
    </div>
  )
}

export default Calci