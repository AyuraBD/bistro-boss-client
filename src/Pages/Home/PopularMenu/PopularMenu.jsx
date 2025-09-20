import SectionTitle from '../../../Components/Sections/SectionTitle'
import MenuItem from '../../Shared/MenuItem/MenuItem';
import useMenu from '../../../Hooks/UseMenu';

const PopularMenu = () => {
  const [menu, loading] = useMenu();
  const popular = menu.filter(item => item.category === "popular");
  return (
    <section>
      <SectionTitle heading="from our menu" subHeading="--Popular items --">
      </SectionTitle>
      <div className='grid md:grid-cols-2 gap-8'>
        {popular.map(item => <MenuItem key={item._id} item={item}></MenuItem>)}
      </div>
      <div className='text-center mt-8'> 
        <button className="btn btn-outline border-0 border-b-3 mt-3">View full menu</button>
      </div>
    </section>
  )
}

export default PopularMenu