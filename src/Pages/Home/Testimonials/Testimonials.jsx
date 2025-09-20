import { useEffect, useState } from 'react'
import SectionTitle from '../../../Components/Sections/SectionTitle'
import {Swiper,  SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Rating } from '@smastrom/react-rating'

import '@smastrom/react-rating/style.css'

import "swiper/css";
import "swiper/css/navigation";
import { FaQuoteLeft } from 'react-icons/fa';
const Testimonials = () => {
  const [reviews, setReviews] = useState([]);
  useEffect(()=>{
    fetch('http://localhost:5000/reviews')
    .then(res => res.json())
    .then(data => setReviews(data))
    .catch(err => console.log(err))
  },[])
  return (
    <section className='my-20'>
      <SectionTitle subHeading="--What our client say" heading="Testimonials">
      </SectionTitle>
      <div>
        <Swiper navigation={true} modules={[Navigation]} className='mySwiper'>
          {reviews.map(review => <SwiperSlide key={review._id}>
            <div className='m-24 text-center'>
              <div className='flex flex-col pb-10 items-center justify-center'>
                <Rating style={{maxWidth:180}} value={review.rating} readOnly></Rating>
              </div>
              <div className='mb-6 flex items-center w-fll justify-center'>
                <FaQuoteLeft className='text-5xl'></FaQuoteLeft>
              </div>
              <p className='px-6'>{review.details}</p>
              <h3 className='text-2xl text-orange-300 mt-5'>{review.name}</h3>
            </div>
          </SwiperSlide>)}
        </Swiper>
      </div>

    </section>
  )
}

export default Testimonials