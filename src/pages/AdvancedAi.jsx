import React from 'react'
import Advanced from "../data/advancedversion"
import Card from './Card'

const AdvancedAi = () => {
  return (
    <div className='container bg-dark my-5'>
      <div className=' row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4'>
      {
        Advanced.map((ele,i)=> (<div className='col' key={i}>
        <Card key={i} {...ele}/></div>))
      }
      </div>
    </div>
  )
}

export default AdvancedAi
