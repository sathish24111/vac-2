import React from 'react'

import Form from '../hooks/Form'
import User from '../components/User'
import State from '../hooks/State'

const Home = () => {
  return (
    <div>
        <h1>Home</h1>
        
      <Form/>
      <State/>
      <User name="Sathish"  />
      <user age={19}/>
    </div>
  )
}

export default Home