import React from 'react'
import Basic from "../data/basicversion"
import Card from '../pages/Card'

const BasicVersionAi = () => {
  return (
    <div className='container  bg-secondary my-5'>
      <div className=' row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4'>
      {
        Basic.map((ele,i)=> (<div className='col' key={i}>
        <Card key={i} {...ele}/></div>))
      }
      </div>
    </div>
  )
}

export default BasicVersionAi
