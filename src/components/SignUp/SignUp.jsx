import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const SignUp = (props) => {
  const navigate = useNavigate()

  const initialState = {
    username: '',
    password: '',
    passwordConf: '',
    age: '',
    weight: '',
    height: '',
    gender: '',
  }

  const [formData, setFormData] = useState(initialState)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (props.user) {
      navigate('/')
    }
  }, [props.user])

  const handleChange = (evt) => {
    setFormData({ ...formData, [evt.target.name]: evt.target.value })
  }

  const handleSubmit = async (evt) => {
    evt.preventDefault()

    const result = await props.handleSignUp(formData)

    if (result.success) {
      navigate('/')
    } else {
      setError(result.message)
    }
  }

  let formIsInvalid = true

  if (
    formData.username &&
    formData.password &&
    formData.password === formData.passwordConf &&
    formData.age &&
    formData.weight &&
    formData.height &&
    formData.gender
  ) {
    formIsInvalid = false
  }

  return (
    <main>
      <div>
        <h1>Sign Up</h1>

        {error && <p>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username">
              Username
            </label>

            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter your username"
              autoComplete="username"
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="password">
              Password
            </label>

            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="passwordConf">
              Confirm Password
            </label>

            <input
              type="password"
              name="passwordConf"
              id="passwordConf"
              placeholder="Confirm your password"
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="age">
              Age
            </label>

            <input
              type="number"
              name="age"
              id="age"
              placeholder="Enter your age"
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="weight">
              Weight
            </label>

            <input
                type="number"
                step="0.1"
                min="0"
                name="weight"
                placeholder="Enter your weight (kg)"
                onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="height">
              Height
            </label>

            <input
                type="number"
                step="0.1"
                min="0"
                name="height"
                placeholder="Enter your height (cm)"
                onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="gender">
              Gender: 
            </label>

            <input 
                type="radio" 
                name="gender" 
                id="male" 
                value="male" 
                onChange={handleChange} 
            />
                <label htmlFor="male">Male</label>
            <input 
                type="radio"   
                name="gender" 
                id="female" 
                value="female" 
                onChange={handleChange}
            />
            <label htmlFor="female">Female</label>
          </div>
          <button
            type="submit"
            disabled={formIsInvalid}>
            Sign Up
          </button>



        </form>

        <div>
          <p>Already have an account?</p>

          <Link to="/sign-in">
            Go to Sign In.
          </Link>

        </div>
      </div>
    </main>
  )
}

export default SignUp