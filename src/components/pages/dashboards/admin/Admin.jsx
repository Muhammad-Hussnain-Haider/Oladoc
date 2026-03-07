import React from 'react'
import Sidebar from './Sidebar'
import Searchbar from './searchbar'
import GreetingContainer from './GreetingContainer'
import Calender from './Calender'
import SmallContainer from './SmallContainer'

const Admin = () => {
  return (
    <div className='bg-gray-100 min-h-screen fixed top-0 left-0 w-full'>
      <Sidebar />
      <Searchbar/>
      <GreetingContainer/>
      <Calender/>
      <SmallContainer/>
    </div>
  )
}

export default Admin
