import SectionTitle from '../../../Components/Sections/SectionTitle'
import chefSalad from '../../../assets/home/slide1.jpg';
const ChefReccomends = () => {
  return (
    <section className='mt-12'>
      <div className='bg-black text-center py-10 mb-14'>
        <h3 className='text-3xl'>Call Us: +88 0192345678910</h3>
      </div>
      <SectionTitle subHeading="--Should try--" heading="Chef Reccomends"></SectionTitle>
      <div className='grid md:grid-cols-3 mt-4 gap-3'>
        <div className="bg-base-200 px-3">
          <div className="">
            <img
              src={chefSalad}
              className="w-full mb-3"
            />
            <div className='text-center py-6'>
              <h1 className="text-3xl font-bold">Caeser Salad</h1>
              <p className="py-2">
                Lettuce, Eggs, Parmesan Cheese, Chicken Breast Fillets.
              </p>
              <button className="btn btn-outline border-0 border-b-3 uppercase">Add to cart</button>
            </div>
          </div>
        </div>
        <div className="bg-base-200 px-3">
          <div className="">
            <img
              src={chefSalad}
              className="w-full mb-3"
            />
            <div className='text-center py-6'>
              <h1 className="text-3xl font-bold">Caeser Salad</h1>
              <p className="py-2">
                Lettuce, Eggs, Parmesan Cheese, Chicken Breast Fillets.
              </p>
              <button className="btn btn-outline border-0 border-b-3 uppercase">Add to cart</button>
            </div>
          </div>
        </div>
        <div className="bg-base-200 px-3">
          <div className="">
            <img
              src={chefSalad}
              className="w-full mb-3"
            />
            <div className='text-center py-6'>
              <h1 className="text-3xl font-bold">Caeser Salad</h1>
              <p className="py-2">
                Lettuce, Eggs, Parmesan Cheese, Chicken Breast Fillets.
              </p>
              <button className="btn btn-outline border-0 border-b-3 uppercase">Add to cart</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChefReccomends