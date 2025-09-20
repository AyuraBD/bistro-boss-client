import React, { useRef } from 'react'
import SectionTitle from '../../Components/Sections/SectionTitle'
import { Helmet } from 'react-helmet-async'
import Cover from '../Shared/Cover/Cover'
import contactImg from '../../assets/contact/banner.jpg'
import { FiPhoneCall } from 'react-icons/fi'
import { FaLocationDot } from 'react-icons/fa6'
import { FaRegClock } from 'react-icons/fa'
import ReCAPTCHA from "react-google-recaptcha";


const Contact = () => {
  const recaptchaRef = useRef();
  
  const handleSubmit = (e) =>{
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const number = form.number.value;
    const message = form.message.value;
    const wholeMessage = {name, email, number, message}
      const token = recaptchaRef.current.getValue();
      if(!token){
        return alert('Please complete ReCAPTCHA')
      }
      console.log('Google captcha');
      fetch('http://localhost:5000/verify', {
        method: 'POST',
        headers: {
          'Content-type' : 'application/json'
        },
        body: JSON.stringify({token})
      })
      .then(res => res.json())
      .then(data => {
        console.log(data,'Captcha is verified.')
  // Send message if captcha is verified
        if(data.success === true){
          fetch('http://localhost:5000/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(wholeMessage)
          })
          .then(res => res.json())
          .then(data => {
            if (data.success) {
              alert('Message sent successfully!');
            }
          })
          .catch(err => console.log(err.message, 'Message couldnt send'))
        }
      })
      .catch(err => console.log(err.message))
  }

  return (
    <div>
      <Helmet>
        <title>Contact Bistro</title>
      </Helmet>
      <Cover img={contactImg} title="Contact us" coverText="Would you like to try a dish?"></Cover>
      <div className='px-4 lg:px-14'>
        <section className='py-14'>
          <div>
            <SectionTitle heading="Our Location" subHeading="-- Visit Us --"></SectionTitle>
          </div>
          {/* Location */}
          <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4'>
            <div className='border border-gray-100'>
              <div className='flex justify-center items-center bg-[#D1A054] text-white p-2'>
                <FiPhoneCall></FiPhoneCall>
              </div>
              <div className='m-3 mt-0 h-28 flex flex-col justify-center items-center bg-gray-100'>
                <h4 className='uppercase mb-2 font-semibold text-xl'>Phone</h4>
                <p>+31 12345678 09</p>
              </div>
            </div>
            <div className='border border-gray-100'>
              <div className='flex justify-center items-center bg-[#D1A054] text-white p-2'>
                <FaLocationDot></FaLocationDot>
              </div>
              <div className='m-3 mt-0 h-28 flex flex-col justify-center items-center bg-gray-100'>
                <h4 className='uppercase mb-2 font-semibold text-xl'>Address</h4>
                <p>+31 12345678 09</p>
              </div>
            </div>
            <div className='border border-gray-100'>
              <div className='flex justify-center items-center bg-[#D1A054] text-white p-2'>
                <FaRegClock></FaRegClock>
              </div>
              <div className='m-3 mt-0 h-28 flex flex-col justify-center items-center bg-gray-100'>
                <h4 className='uppercase mb-2 font-semibold text-xl'>Working Hours</h4>
                <p>Mon - Fri: 08:00 - 22:00</p>
                <p>Sat - Sun: 10:00 - 23:00</p>
              </div>
            </div>
          </div>
        </section>
        {/* Contact form */}
        <section className='py-14'>
          <div>
            <SectionTitle heading="Contact form" subHeading="-- Send Us a Message --"></SectionTitle>
          </div>
          <div className='bg-gray-400 p-10'>
            <form onSubmit={handleSubmit}>
              <div className='flex flex-col lg:flex-row gap-4 justify-between items-center mb-4'>
                <div className='w-full lg:w-1/2'>
                  <label htmlFor="name">Name*</label>
                  <input className='input w-full outline-0 border-0' type="text" name='name' placeholder='Enter your name' required/>
                </div>
                <div className='w-full lg:w-1/2'>
                  <label htmlFor="email">Email*</label>
                  <input className='input w-full outline-0 border-0' type="email" name='email' placeholder='Enter your email'  />
                </div>
              </div>
              <div className='w-full mb-4'>
                <label htmlFor="phone">Phone*</label>
                <input className='input w-full outline-0 border-0' type="number" name='number' placeholder='Enter your phone number' />
              </div>
              <div className='mb-4'>
                <label htmlFor="phone">Message*</label>
                <textarea className='bg-white w-full border-0 p-4' name='message' type='text' rows='4' placeholder='Write your message here'></textarea>
              </div>
              {/* I am not a robot captch */}
              <div className="mb-8">
                  <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey="6LfxQ4IrAAAAAFx98FhmZvZZz4HPPTRG9_sNEKy0"
                />
              </div>
              <div className="text-center">
                <input className='bg-[#D1A054] cursor-pointer text-white py-3 px-6' type="submit" value="Send Message"  />
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Contact