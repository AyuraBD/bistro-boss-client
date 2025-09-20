import Cover from "../Shared/Cover/Cover"
import orderImg from '../../assets/shop/banner2.jpg'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import OrderTab from "./OrderTab/OrderTab";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import useMenu from "../../Hooks/UseMenu";
const Order = () => {
  const categories = ['salads', 'pizzas', 'soups', 'desserts', 'drinks'];
  const {category} = useParams();
  const categoryIndex = categories.indexOf(category);
  const [tabIndex, setTabIndex] = useState(categoryIndex);
  const [menu] = useMenu();

  const salads = menu.filter(item => item.category === 'salad');
  const pizzas = menu.filter(item => item.category === 'pizza');
  const soups = menu.filter(item => item.category === 'soup');
  const desserts = menu.filter(item => item.category === 'dessert');
  const drinks = menu.filter(item => item.category === 'drinks');

  return (
    <div>
      <Helmet>
        <title>Bistro boss | Order Food</title>
      </Helmet>
      <Cover img={orderImg} title="Order food" coverText="Would you like to try a dish?"></Cover>
      <div className="py-16">
        <Tabs defaultIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
          <TabList className="text-center mb-10">
            <Tab>SALADS</Tab>
            <Tab>PIZZAS</Tab>
            <Tab>SOUPS</Tab>
            <Tab>DESSERTS</Tab>
            <Tab>DRINKS</Tab>
          </TabList>

          <TabPanel>
            <OrderTab items={salads}></OrderTab>
          </TabPanel>
          <TabPanel>
            <OrderTab items={pizzas}></OrderTab>
          </TabPanel>
          <TabPanel>
            <OrderTab items={soups}></OrderTab>
          </TabPanel>
          <TabPanel>
            <OrderTab items={desserts}></OrderTab>
          </TabPanel>
          <TabPanel>
            <OrderTab items={drinks}></OrderTab>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  )
}

export default Order