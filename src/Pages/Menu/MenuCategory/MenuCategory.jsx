import { Link } from "react-router-dom"
import Cover from "../../Shared/Cover/Cover"
import MenuItem from "../../Shared/MenuItem/MenuItem"

const MenuCategory = ({items, title, coverImg, coverText}) => {
  return (
    <div>
      {title && <Cover img={coverImg} title={title} coverText={coverText}></Cover>}
      <div className='grid md:grid-cols-2 gap-8 pt-16'>
        {items.map(item => <MenuItem key={item._id} item={item}></MenuItem>)}
      </div>
      <div className="text-center">
        <Link to={`/order/${title}`} className="btn btn-outline border-0 border-b-4 mt-8 text-center mx-auto hover:bg-black hover:text-white">
          Order your favorite food
        </Link>
      </div>
    </div>
  )
}

export default MenuCategory