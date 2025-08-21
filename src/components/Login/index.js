import {useState} from 'react'
import Cookies from 'js-cookie'
import {Redirect, useHistory} from 'react-router-dom'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const history = useHistory()

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken) {
    return <Redirect to="/" />
  }

  const onSubmit = async event => {
    event.preventDefault()

    if (username.trim() === '') {
      setErrorMsg('Please enter your username')
      return
    }
    if (password.trim() === '') {
      setErrorMsg('Please enter your password')
      return
    }

    // Simulate login API call, replace with actual API
    if (username === 'admin' && password === 'admin123') {
      const token = 'dummy-jwt-token'
      Cookies.set('jwt_token', token, {expires: 30})
      history.replace('/')
    } else {
      setErrorMsg('Invalid username or password')
    }
  }

  return (
    <div className="login-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
        alt="website logo"
        className="login-logo"
      />
      <form className="login-form" onSubmit={onSubmit}>
        <label htmlFor="username">USERNAME</label>
        <input
          id="username"
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label htmlFor="password">PASSWORD</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        {errorMsg && <p className="error-message">{errorMsg}</p>}

        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login
