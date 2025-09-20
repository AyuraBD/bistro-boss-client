import React from 'react'

const MenuItem = ({item}) => {
  const {name, image, recipe, price} = item;
  return (
    <div className='flex gap-3'>
      <img style={{borderRadius: '0 200px 200px 200px'}} className='w-[120px]' src={image} alt={name} />
      <div>
        <h3 className='uppercase text-2xl mb-2'>{name}----------</h3>
        <p className='mb-2'>{recipe}</p>
        <p className='text-yellow-500'>Price: {price}</p>
      </div>
    </div>
  )
}

export default MenuItem