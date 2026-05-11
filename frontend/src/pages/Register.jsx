

import {useState} from 'react'

import {useNavigate} from 'react-router-dom'

import axios from '../api/axios'

const Register = () => {
  const navigate = useNavigate()

  const [formData, setFormData] =
    useState({
      username: '',
      email: '',
      password: ''
    })

  const changeInput = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const submitForm = async e => {
    e.preventDefault()

    try {
      await axios.post(
        '/api/auth/register',
        formData
      )

      alert('Registered Successfully')

      navigate('/')
    } catch (error) {
      alert('Registration Failed')
    }
  }

  return (
    <div className='auth-container'>
      <form
        className='auth-form'
        onSubmit={submitForm}
      >
        <h1>Register</h1>

        <input
          name='username'
          placeholder='Username'
          onChange={changeInput}
        />

        <input
          name='email'
          placeholder='Email'
          onChange={changeInput}
        />

        <input
          name='password'
          type='password'
          placeholder='Password'
          onChange={changeInput}
        />

        <button type='submit'>
          Register
        </button>
      </form>
    </div>
  )
}

export default Register