import React from 'react'
import Permium from "../data/permiumversion"
import Card from './Card'

const PermiumAi = () => {
  return (
     <div className='container bg-warning my-5'>
      <div className=' row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4'>
      {
        Permium.map((ele,i)=> (<div className='col' key={i}>
        <Card key={i} {...ele}/></div>))
      }
      </div>
    </div>
  )
}

export default PermiumAi
