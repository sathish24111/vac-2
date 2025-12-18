import React, { useEffect } from 'react'

const About = () => {
  const [users,setUsers ]=useState([])
  useEffect(()=>{
    const fetchUsers=async()=>{
      const res=await fetch('https://jsonplaceholder.typicode.com/posts')
      const data =await res.json();
      setUsers(data);
    }
    fetchUsers()
  },[])
  return (
    <div>About</div>
  )
}

export default About