import React from 'react'
import Navbar from './components/section1/navbar'
import Page1content from './components/section1/Page1content'
import Section2 from './components/section2/Section2'
import Section1 from './components/section1/Section1'

const App = () => {

  const user = [
    {
      img:'https://images.unsplash.com/photo-1679951124125-50cc4029d727?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className="absolute inset-0 h-full w-full object-cover'
    },
    {
      img: 'https://images.unsplash.com/photo-1691645420225-1b76f83c9c08?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      img:'https://images.unsplash.com/photo-1672915619138-108a218cfcd2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ]

  return (
    <div>
      <Section1 users={user}/>
      <Section2 />
    </div>
  )
}

export default App