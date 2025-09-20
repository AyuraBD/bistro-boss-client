import React from 'react'
import Banner from './Banner'
import Category from './Category'
import PopularMenu from './PopularMenu/PopularMenu'
import Featured from './Featured/Featured'
import Testimonials from './Testimonials/Testimonials'
import About from './About/About'
import ChefReccomends from './ChefReccomends/ChefReccomends'
import { Helmet } from 'react-helmet-async'

export const Home = () => {
  return (
    <>
      <Helmet>
        <title>Bistro home</title>
      </Helmet>
      <Banner></Banner>
      <Category></Category>
      <About></About>
      <PopularMenu></PopularMenu>
      <ChefReccomends></ChefReccomends>
      <Featured></Featured>
      <Testimonials></Testimonials>
    </>
  )
}
