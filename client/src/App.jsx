import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './Nav';
import Main from './Main';
import Menu from './Menu';
import RelatedItems from './RelatedItems';
import Login from './Login';
import Signup from './Signup';

import './App.css';

const restaurants = [
    { id: 1, name: "Biryani", cuisine: "Biryani, Mughlai, North Indian", rating: 4.5, deliveryTime: "30-35 min", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop", priceForTwo: 400, discount: "50% OFF" },
    { id: 2, name: "Pizza", cuisine: "Pizza, Italian, Fast Food", rating: 4.3, deliveryTime: "25-30 min", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop", priceForTwo: 500, discount: "30% OFF" },
    { id: 3, name: "South Indian", cuisine: "South Indian, Chinese, North Indian", rating: 4.6, deliveryTime: "35-40 min", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop", priceForTwo: 350, discount: "40% OFF" },
    { id: 4, name: "Burgers", cuisine: "Burgers, Fast Food, Beverages", rating: 4.2, deliveryTime: "20-25 min", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop", priceForTwo: 300, discount: "25% OFF" },
    { id: 5, name: "Vegetable Poha (Flattened Rice with Vegetables)", cuisine: "Vegetable Poha, Breakfast, Indian", rating: 4.7, deliveryTime: "40-45 min", image: "https://tse1.mm.bing.net/th/id/OIP.kEsGEpwNyV2-mEB0olZyJAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 6, name: "Oats Vegetable Upma  ", cuisine: "Upma", rating: 4.4, deliveryTime: "35-40 min", image: "https://images.squarespace-cdn.com/content/v1/5d10b2995d7640000181db5d/1610732976364-FH28UALS1N5MKJRE1Y12/Chhayasfood+oats+upma+-+ready+to+eat" },
    { id: 7, name: "Oatmeal Thick Shake", cuisine: "Oatmeal Thick Shake ", rating: 4.5, deliveryTime: "30-35 min", image: "https://th.bing.com/th/id/OIP.ZQSNicL23cN9bT4If8rebwHaLG?w=204&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 8, name: "Ragi Dosa with Coconut Chutney", cuisine: "South Indian, Breakfast, Snacks", rating: 4.3, deliveryTime: "25-30 min", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&h=300&fit=crop", priceForTwo: 250, discount: "40% OFF" },
    { id: 9, name: "Salads", cuisine: "Salads, Smoothies, Healthy Food", rating: 4.8, deliveryTime: "20-25 min", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", priceForTwo: 350, discount: "45% OFF" },
    { id: 10, name: "Minty Millet Idly", cuisine: "Minty Millet Idly", rating: 4.6, deliveryTime: "35-40 min", image: "https://www.bing.com/th/id/OIP.acHMl7OKBxP2eZEgFZ7bJgHaFj?w=237&h=211&c=8.rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2" },
    { id: 12, name: "Millet Pongal", cuisine: "Millet Pongal", rating: 4.5, deliveryTime: "30-35 min", image: "https://vismaifood.com/storage/app/uploads/public/0ad/d04/0dc/thumb__1200_0_0_0_auto.jpg" },
    { id: 13, name: "Chickpea Salad Toast", cuisine: "Chickpea Salad Toast", rating: 4.7, deliveryTime: "35-40 min", image: "https://th.bing.com/th/id/OIP.HXKJiUN37klh5-hlF1fh1wHaJ4?w=208&h=277&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", priceForTwo: 450, discount: "40% OFF" },
    { id: 14, name: "Stuffed Vegetable Paratha ", cuisine: "Stuffed Vegetable Paratha", rating: 4.6, deliveryTime: "40-45 min", image: "https://5.imimg.com/data5/SELLER/Default/2024/3/396352425/QD/FY/LC/23347542/frozen-mix-veg-paratha-500x500.jpg", priceForTwo: 700, discount: "25% OFF" },
    { id: 15, name: "Avocado Chickpea Glow Bowl", cuisine: "Avocado Chickpea Glow Bowl", rating: 4.3, deliveryTime: "30-35 min", image: "https://tse2.mm.bing.net/th/id/OIP.Hyo_aaUCaoljcyONwdvgrQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 16, name: "Cabbage Apple Slim Salad", cuisine: "Cabbage Apple Slim Salad", rating: 4.5, deliveryTime: "25-30 min", image: "https://tse2.mm.bing.net/th/id/OIP.ahbmBse_nROePE_EvbYzSwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", priceForTwo: 320, discount: "40% OFF" },
    { id: 22, name: "Sandwiches", cuisine: "Sandwiches, Wraps, Panini", rating: 4.3, deliveryTime: "20-25 min", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop", priceForTwo: 250, discount: "30% OFF" },
    { id: 23, name: "Fried Chicken", cuisine: "Fried Chicken, Wings, Fast Food", rating: 4.4, deliveryTime: "25-30 min", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop", priceForTwo: 350, discount: "35% OFF" },
    { id: 24, name: "Juices", cuisine: "Juices, Smoothies, Cold Pressed", rating: 4.7, deliveryTime: "15-20 min", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop", priceForTwo: 200, discount: "25% OFF" },
    { id: 26, name: "Pancakes", cuisine: "Pancakes, Waffles, Breakfast", rating: 4.6, deliveryTime: "30-35 min", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop", priceForTwo: 320, discount: "30% OFF" },
    { id: 27, name: "Kebab", cuisine: "Kebab, Seekh, Tandoor", rating: 4.4, deliveryTime: "30-35 min", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop", priceForTwo: 420, discount: "35% OFF" },
    { id: 30, name: "Ice Cream", cuisine: "Ice Cream, Gelato, Desserts", rating: 4.8, deliveryTime: "20-25 min", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop", priceForTwo: 200, discount: "30% OFF" },
    { id: 31, name: "Mughlai", cuisine: "Mughlai, Biryani, Kebabs", rating: 4.5, deliveryTime: "35-40 min", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop", priceForTwo: 480, discount: "40% OFF" },
    { id: 35, name: "Soups", cuisine: "Soups, Stews, Comfort Food", rating: 4.2, deliveryTime: "20-25 min", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop", priceForTwo: 180, discount: "40% OFF" },
    { id: 39, name: "Omelette", cuisine: "Omelette, Breakfast, Eggs", rating: 4.4, deliveryTime: "15-20 min", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop", priceForTwo: 150, discount: "50% OFF" },
    { id: 44, name: "Tandoor", cuisine: "Tandoor, Indian, Kebabs", rating: 4.5, deliveryTime: "30-35 min", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop", priceForTwo: 450, discount: "35% OFF" },
    { id: 58, name: "Smoothies", cuisine: "Smoothies, Acai Bowls, Healthy", rating: 4.7, deliveryTime: "15-20 min", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop", priceForTwo: 220, discount: "40% OFF" },
    
];

function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Main restaurants={restaurants} />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/related" element={<RelatedItems />} />
        <Route path="/recipe" element={<Menu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
