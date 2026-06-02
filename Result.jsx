import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function Result() {

  const location = useLocation()
  const navigate = useNavigate()

  const { bmi, status } = location.state || {}

  const images = {
    Underweight: "https://as1.ftcdn.net/jpg/02/32/47/42/1000_F_232474258_5yr9FAWnXb8l8Uv9Dz3Fule2SSTABN06.jpg",
    Normal: "https://i.pinimg.com/736x/b2/1a/3d/b21a3d0fbdb53b62ed266aa0c9d2b2d3.jpg",
    Overweight: "https://media.istockphoto.com/id/1413399194/vector/young-overweight-man-worries-about-his-fat-belly.jpg?s=612x612&w=0&k=20&c=KEf5pqZksbVBW6gY1mR9Le2e1p_XMSbgza9X83Zpb_4=",
    Obese: "https://media.istockphoto.com/id/1362689270/vector/weight-loss-man-before-diet-poses-cartoon-funny-character-on-white-background-fat-guy-before.jpg?s=612x612&w=0&k=20&c=c8pSbqIvHxh4OlMgun-sGz8lDEVwOoAByqjvo7pvd2I="
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>BMI RESULT</h1>

      <h2>Your BMI: {bmi}</h2>
      <h2>Status: {status}</h2>

      {status && (
        <img
          src={images[status]}
          alt={status}
          width="200"
        />
      )}

      <br /><br />

      <button onClick={() => navigate("/")}>
        Calculate Again
      </button>
    </div>
  )
}
export default Result