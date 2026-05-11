

import {
  useState,
  useContext
} from 'react'

import {
  useNavigate,
  Link
} from 'react-router-dom'

import axios from '../api/axios'

import {AuthContext} from '../context/AuthContext'

const Login = () => {
  const [email, setEmail] = useState('')

  const [password, setPassword] =
    useState('')

  const {setUser} =
    useContext(AuthContext)

  const navigate = useNavigate()

  const submitForm = async e => {
    e.preventDefault()

    try {
      const response = await axios.post(
        '/api/auth/login',
        {
          email,
          password
        }
      )

      localStorage.setItem(
        'token',
        response.data.token
      )

      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      )

      setUser(response.data.user)

      navigate('/dashboard')
    } catch (error) {
      alert('Invalid credentials')
    }
  }

  return (
    <div className='auth-container'>
      <form
        className='auth-form'
        onSubmit={submitForm}
      >
        <h1>Chat App</h1>

        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={e =>
            setEmail(e.target.value)
          }
        />

        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={e =>
            setPassword(e.target.value)
          }
        />

        <button type='submit'>
          Login
        </button>

        <Link to='/register'>
          Create Account
        </Link>
      </form>
    </div>
  )
}

export default Login