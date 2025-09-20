import SectionTitle from "../../../Components/Sections/SectionTitle"
import featured from "../../../assets/home/featured.jpg"
import './Featured.css'
const Featured = () => {
  return (
    <div className="featured-item bg-fixed my-20">
      <div className="bg-slate-900/50">
        <SectionTitle heading="Featured items" subHeading="--Check it out--">
        </SectionTitle>
        <div className="md:flex gap-4 justify-center items-center px-20 md:py-20 md:px-36">
          <div>
            <img src={featured} alt="" />
          </div>
          <div>
            <p>Aug 20, 2026</p>
            <p>Where can i get some</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ratione perspiciatis dolores ipsam, obcaecati laborum minima eligendi in vero delectus tenetur accusantium cumque placeat excepturi officia animi molestias magnam repellendus facilis!</p>
            <button className="btn btn-outline border-0 border-b-3 mt-3">Read more</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Featured