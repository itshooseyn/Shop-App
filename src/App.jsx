import React, { useState, useEffect } from 'react'
import Card from './Components/Card'
import Header from './Components/Header'

export default function App() {

  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)


  async function gettingDatas() {
    try {
      await fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => {
          console.log(data);
          setProducts(data)
          setIsLoading(false)
        })
    }
    catch (error) {
      throw new Error('اطلاعات دریافت نشد')
    }
  }

  useEffect(() => {
    setTimeout(() => {
      gettingDatas()
    }, 3000)
  }, [])

  return (
    <>
      <Header />
      <div className='grid grid-cols-4 w-[75%] mx-auto'>
        {isLoading ? (
          <div className=" ms-150 w-70 mt-90">
            <p className="text-white text-2xl font-bold animate-pulse">
              Loading Products...
            </p>
          </div>

        ) : (
          products.map(pro => (
            <Card key={pro.id} price={pro.price} description={pro.description} title={pro.title} category={pro.category} image={pro.image} />
          ))
        )}

      </div>
    </>
  )
}
