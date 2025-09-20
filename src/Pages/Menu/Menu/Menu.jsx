import { Helmet } from "react-helmet-async"
import Cover from "../../Shared/Cover/Cover"
import menuImg from "../../../assets/menu/banner3.jpg"
import dessertImg from '../../../assets/menu/dessert-bg.jpeg'
import pizzaImg from '../../../assets/menu/pizza-bg.jpg'
import saladImg from '../../../assets/menu/salad-bg.jpg'
import soupImg from '../../../assets/menu/soup-bg.jpg'
import useMenu from "../../../Hooks/useMenu"
import SectionTitle from '../../../Components/Sections/SectionTitle'
import MenuCategory from "../MenuCategory/MenuCategory"

const Menu = () => {
  const [menu] = useMenu();
  const offered = menu.filter(item => item.category === 'offered');
  const dessert = menu.filter(item => item.category === 'dessert');
  const pizza = menu.filter(item => item.category === 'pizza');
  const salad = menu.filter(item => item.category === 'salad');
  const soup = menu.filter(item => item.category === 'soup');

  return (
    <div>
      <Helmet>
        <title>Bistro menu</title>
      </Helmet>
      <Cover img={menuImg} title="Our menu" coverText="Would you like to try a dish?"></Cover>

{/* Today's offer */}
    <section>
      <SectionTitle subHeading="-- Don't miss--" heading="Today's Offer"></SectionTitle>
      <MenuCategory items={offered}></MenuCategory>
    </section>
    {/* Desserts */}
    <section className="py-16">
      <MenuCategory coverImg={dessertImg} title="desserts" coverText="Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." items={dessert}></MenuCategory>
    </section>
    {/* Pizza */}
    <section className="py-16">
      <MenuCategory coverImg={pizzaImg} title="pizzas" coverText="Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." items={pizza}></MenuCategory>
    </section>
    {/* Salad */}
    <section className="py-16">
      <MenuCategory coverImg={saladImg} title="salads" coverText="Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." items={salad}></MenuCategory>
    </section>
    {/* Soup */}
    <section className="py-16">
      <MenuCategory coverImg={soupImg} title="soups" coverText="Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." items={soup}></MenuCategory>
    </section>
    </div>
  )
}

export default Menu