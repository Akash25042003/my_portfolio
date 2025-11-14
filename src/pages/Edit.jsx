import React from 'react'
import Edit_nav from '../components/Edit_nav'
import { Outlet } from 'react-router-dom'

const Edit = () => {
  return (
    <div>
        <Edit_nav/>
        <Outlet/>
    </div>
  )
}

export default Edit