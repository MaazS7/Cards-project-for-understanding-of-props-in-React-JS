import React from 'react'
import Navbar from './navbar.jsx'
import Page1content from './Page1content'

const Section1 = (props) => {
  return (
    <div className=''>
      <Navbar />
      <Page1content users = {props.users}/>
    </div>
  )
}

export default Section1