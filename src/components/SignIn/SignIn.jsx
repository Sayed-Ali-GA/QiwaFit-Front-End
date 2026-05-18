import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const SignIn = (props) => {
  const navigate = useNavigate()

  const initialState = {
    username: '',
    password: '',
  }

  const [formData, setFormData] = useState(initialState)

  useEffect(() => {
    if (props.user) {
      navigate('/')
    }
  }, [props.user])

  const handleChange = (evt) => {
    setFormData({ ...formData, [evt.target.name]: evt.target.value })
  }

  const handleSubmit = (evt) => {
    evt.preventDefault()
    props.handleSignIn(formData)
    navigate('/')
  }

  return (
    <main>
      <div>
        <h1>Sign In</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Username</label>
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
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              onChange={handleChange}
            />
          </div>

          <button type="submit">
            Sign In
          </button>
        </form>

        <div>
          <p>Don't have an account yet?</p>

          <Link to="/sign-up">
            Go to Sign Up
          </Link>

        </div>
      </div>
    </main>
  )
}

export default SignIn
