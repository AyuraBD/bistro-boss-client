import { FoodCard } from '../../../Components/Sections/FoodCard/FoodCard'

const OrderTab = ({ items }) => {
  return (
    <div className='grid md:grid-cols-3 mt-4 gap-3'>
      {items.map(item => <FoodCard key={item._id} item={item}></FoodCard>)}
    </div>
  )
}

export default OrderTab