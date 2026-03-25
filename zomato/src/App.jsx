import './App.css';
import '../src/assets/chicken biriyani.jpg';
import '../src/assets/idli.jpg';
import './assets/fried rice.jpg';

import React, { useState } from 'react';

function App() {

const [search, setSearch] = useState("");
const [cart, setCart] = useState({});

const foods = [
{
name: "Idli",
hotel: "Udupi Hotel",
rating: "4.3",
price: "₹40",
image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc"
},
{
name: "Rava Idli",
hotel: "Udupi Hotel",
rating: "4.3",
price: "₹40",
image: "https://tse3.mm.bing.net/th/id/OIP.3SIcJ5v0UkoyN6AhK_YIdgHaEK?pid=Api&P=0&h=180"
},
{
name: "Set Dosa",
hotel: "Sri Krishna Bhavan",
rating: "4.5",
price: "₹70",
image: "https://foodandremedy.com/wp-content/uploads/2017/04/Set-Dose-3.jpg"
},
{
name: "Masala Dosa",
hotel: "Sri Krishna Bhavan",
rating: "4.5",
price: "₹70",
image: "https://tse3.mm.bing.net/th/id/OIP.XCQCWwQFl_IH52b-NKfCTAHaFj?pid=Api&P=0&h=180"
},
{
name: "Chicken Biriyani",
hotel: "Hyderabadi Spice",
rating: "4.7",
price: "₹210",
image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a"
},
{
name: "Veg Biriyani",
hotel: "Hyderabadi Spice",
rating: "4.7",
price: "₹180",
image: "https://tse1.mm.bing.net/th/id/OIP.eNPtoFIvAZzN9d8lXQrFSwHaE8?pid=Api&P=0&h=180"
},
{
name: "Mutton Biriyani",
hotel: "Hyderabadi Spice",
rating: "4.7",
price: "₹280",
image: "https://tse4.mm.bing.net/th/id/OIP.tLau1RR1QQr5doV22q9dFgHaE8?pid=Api&P=0&h=180"
},
{
name: "Roti",
hotel: "Punjabi Dhaba",
rating: "4.2",
price: "₹30",
image: "https://wallpapercave.com/wp/wp11679655.jpg"
},
{
name: "Paneer Butter Masala",
hotel: "Delhi Kitchen",
rating: "4.6",
price: "₹150",
image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7"
},
{
name: "Fried Rice",
hotel: "Chinese Corner",
rating: "4.4",
price: "₹180",
image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
},
{
name: "Vada",
hotel: "Udupi Hotel",
rating: "4.4",
price: "₹90",
image: "https://paattiskitchen.com/wp-content/uploads/2022/11/kmc_20221115_142557.jpg"
},
{
name: "Kanchipuram Idli",
hotel: "Udupi Hotel",
rating: "4.4",
price: "₹60",
image: "https://tse1.mm.bing.net/th/id/OIP.kRCFSPdUWmcgV8XoHTzk8gHaEK?pid=Api&P=0&h=180"
},
{
name: "Mini Idli",
hotel: "Udupi Hotel",
rating: "4.5",
price: "₹80",
image: "https://tse2.mm.bing.net/th/id/OIP.SayJEq6gwT40DkScWXq3sQHaE8?pid=Api&P=0&h=180"
},
{
name: "Curd Rice",
hotel: "Sri Krishna Bhavan",
rating: "4.4",
price: "₹80",
image: "https://tse3.mm.bing.net/th/id/OIP.rTFTjYVJRnn7cr7_bfnQdgHaE7?pid=Api&P=0&h=180"
},
{
name: "South Indian Meals",
hotel: "Udupi Hotel",
rating: "4.6",
price: "₹120",
image: "https://tse4.mm.bing.net/th/id/OIP.GjIwCh89aXCNSbCMbriWkwHaE7?pid=Api&P=0&h=180"
},
{
name: "Poori",
hotel: "Udupi Hotel",
rating: "4.2",
price: "₹60",
image: "https://as2.ftcdn.net/v2/jpg/04/32/10/33/1000_F_432103345_a7bD2GFz8fsj49m1yYhVj5RtdI2J7aLX.jpg"
},
{
name: "Chole Bhature",
hotel: "Delhi Kitchen",
rating: "4.6",
price: "₹120",
image: "https://hindi.cdn.zeenews.com/hindi/sites/default/files/2022/11/10/1415793-chole-bhature.png"
},
{
name: "Butter Naan",
hotel: "Punjabi Dhaba",
rating: "4.5",
price: "₹50",
image: "https://tse1.mm.bing.net/th/id/OIP.4-MJadzF70r5zcWB7saurQHaEJ?pid=Api&P=0&h=180"
},
{
name: "Chicken Curry",
hotel: "Hyderabadi Spice",
rating: "4.6",
price: "₹220",
image: "https://tse2.mm.bing.net/th/id/OIP.6acjlTnLO9VRUxLonERUJQHaEJ?pid=Api&P=0&h=180"
},
{
name: "Tandoori Chicken",
hotel: "Hyderabadi Spice",
rating: "4.7",
price: "₹260",
image: "https://tse2.mm.bing.net/th/id/OIP.-w1EkRnBzO8wDsxOwuvV7gHaE8?pid=Api&P=0&h=180"
},
{
name: "Veg Noodles",
hotel: "Chinese Corner",
rating: "4.3",
price: "₹140",
image: "https://images.unsplash.com/photo-1585032226651-759b368d7246"
},
{
name: "Chicken Noodles",
hotel: "Chinese Corner",
rating: "4.5",
price: "₹180",
image: "https://i.ytimg.com/vi/MhzBUy-JOCE/maxresdefault.jpg"
},
{
name: "Gobi Manchurian",
hotel: "Chinese Corner",
rating: "4.4",
price: "₹150",
image: "https://cdn.tasteatlas.com/images/dishes/cba6279ae21445539df7e5f35b063bcb.jpg"
},
{
name: "Parotta",
hotel: "Madurai Mess",
rating: "4.4",
price: "₹60",
image: "https://c.ndtvimg.com/2021-05/tj7sdqj8_parotta_625x300_14_May_21.jpg?im=FeatureCrop%2Calgorithm%3Ddnn%2Cwidth%3D1200%2Cheight%3D675"
},
{
name: "Egg Curry",
hotel: "Madurai Mess",
rating: "4.3",
price: "₹120",
image: "https://savoryspin.com/wp-content/uploads/2023/07/Easy-full-boiled-Egg-Curry-720x720.jpg.webp"
}

];

const filteredFoods = foods.filter((item) =>
item.name.toLowerCase().includes(search.toLowerCase())
);

const addItem = (name) => {
setCart((prev) => ({
...prev,
[name]: (prev[name] || 0) + 1
}));
};

const removeItem = (name) => {
setCart((prev) => {
const newCart = { ...prev };
if (newCart[name] > 1) {
newCart[name] -= 1;
} else {
delete newCart[name];
}
return newCart;
});
};

return ( <div>

```
  {/* Navbar */}
  <div className="navbar">
    <h2 className="logo">zomato</h2>

    <div className="nav-links">
      <p>Investor Relations</p>
      <p>Add Restaurant</p>
      <p>Login</p>
      <p>Sign Up</p>

      {/* Cart Icon */}
      <div className="cart-navbar">

        🛒 {Object.values(cart).reduce((a,b)=>a+b,0)}

        <div className="cart-dropdown">

          {Object.keys(cart).length === 0 ? (
            <p>No items added</p>
          ) : (
            Object.keys(cart).map((item,index)=>{

              const foodItem = foods.find(f=>f.name===item)

              return(
                <div className="cart-item" key={index}>

                  <img src={foodItem.image} alt={item}/>

                  <div>
                    <h4>{item}</h4>
                    <p>Qty: {cart[item]}</p>
                  </div>

                  <div className="cart-btns">
                    <button onClick={()=>removeItem(item)}>-</button>
                    <button onClick={()=>addItem(item)}>+</button>
                  </div>

                </div>
              )

            })
          )}

        </div>

      </div>

    </div>
  </div>

  {/* Hero */}
  <div className="hero">
    <h1>Zomato</h1>
    <p>Discover the best food & drinks in your city</p>

    <input
      type="text"
      placeholder="Search for restaurant, cuisine or dish"
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  {/* Cards */}
  <div className="cards">

    <div className="card">
      <h3>Order Online</h3>
      <p>Stay home and order food to your doorstep</p>
    </div>

    <div className="card">
      <h3>Dining</h3>
      <p>View the city's favourite dining places</p>
    </div>

    <div className="card">
      <h3>Nightlife</h3>
      <p>Explore the best nightlife in the city</p>
    </div>

  </div>

  {/* Food Section */}
  <div className="food-section">

    {filteredFoods.map((food, index) => (
      <div className="food-card" key={index}>

        <img src={food.image} alt={food.name} />

        <h3>{food.name}</h3>
        <p>Hotel: {food.hotel}</p>
        <p>Rating ⭐ {food.rating}</p>
        <p>Price: {food.price}</p>

        {cart[food.name] ? (
          <div className="cart-controls">
            <button onClick={() => removeItem(food.name)}>-</button>
            <span>{cart[food.name]}</span>
            <button onClick={() => addItem(food.name)}>+</button>
          </div>
        ) : (
          <button
            className="add-btn"
            onClick={() => addItem(food.name)}
          >
            Add to Cart
          </button>
        )}

      </div>
    ))}

  </div>

</div>

);
}

export default App;
