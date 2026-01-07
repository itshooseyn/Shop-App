import React, { useState, useEffect } from 'react'
import Card from './Components/Card'
import Header from './Components/Header'
import { useRoutes } from 'react-router-dom'
import routes from './routes'

export default function App() {
  const router = useRoutes(routes)
  return (
    <>
      <Header />
      {router}

    </>
  )

}
