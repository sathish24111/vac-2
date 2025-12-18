import React, { useState } from 'react'

const Form = () => {
    const [form,setForm]=useState({
        name:"Sathish",
        email:"sathish123@gmail.com",
        password:"83478543" 

    })
    const handlechange=(e)=>{
        setForm({
            ...Form,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(form);
    }
  return (
    <div>
        <h1>Form</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input type="text" name="name" value={form.name} onChange={handlechange}/> <br/>
              <label htmlFor="email">email:</label>
            <input type="text" name="email" value={form.email} onChange={handlechange}/> <br/>
              <label htmlFor="password">Password:</label>
            <input type="password" name="password" value={form.password} onChange={handlechange}/> <br/>
            <button>Submit</button>

        </form>
    </div>
  )
}

export default Form