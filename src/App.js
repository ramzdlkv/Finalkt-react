import "./App.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Routes, Route, Outlet } from "react-router-dom";
import { fetchProducts } from "./features/productsSlice";
import { fetchCategories } from "./features/categorySlice";

import Login from "./Components/Auth/Auth.js";
import Profile from "./Components/Profile/Profile.js";
import Register from "./Components/Register/Register.js";
import Product from "./Components/Product/Product.js";
import Products from "./Components/Products/Products.js";
import Category from "./Components/Category/Category.js";
import Categories from "./Components/Categories/Categories.js";

const links = [
  { to: "/products", title: "Товары" },
  { to: "/product", title: "Добавить лодку" },
  { to: "/category", title: "Добавить категорию" },
  { to: "/categories", title: "Все категории" },
  { to: "/auth", title: "Вход" },
  { to: "/register", title: "Регистрация" },
  { to: "/home", title: "Личный кабинет" },
];

const categories = [
  { id: 1, image: "./images/categories/1.png", title: "Mobile" },

  { id: 2, image: "./images/categories/2.png", title: "Cosmetics" },

  { id: 3, image: "./images/categories/3.png", title: "Electronics" },

  { id: 4, image: "./images/categories/4.png", title: "Furniture" },

  { id: 5, image: "./images/categories/5.png", title: "Watches" },

  { id: 6, image: "./images/categories/6.png", title: "Decor" },

  { id: 7, image: "./images/categories/7.png", title: "Accessories" },
];

const essentials = [
  {
    id: 1,
    image: "./images/essentials/1.png",
    category: "Daily Essentials",
    discountPercent: 50,
  },
  {
    id: 2,
    image: "./images/essentials/2.png",
    category: "Vegitables",
    discountPercent: 50,
  },
  {
    id: 3,
    image: "./images/essentials/3.png",
    category: "Fruits",
    discountPercent: 50,
  },
  {
    id: 4,
    image: "./images/essentials/4.png",
    category: "Strowberry",
    discountPercent: 50,
  },
  {
    id: 5,
    image: "./images/essentials/5.png",
    category: "Mango",
    discountPercent: 50,
  },
  {
    id: 6,
    image: "./images/essentials/6.png",
    category: "Cherry",
    discountPercent: 50,
  },
];

function HomePage() {
  const dispatch = useDispatch();
  const { products: cards, loading, error } = useSelector((state) => state.products);
  const { categories: boatCategories } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="App">
      <header>
        <div className="left">
          <img src="./images/logo.png" />
          <span>MegaMart</span>
        </div>

        <div className="mid">
          <div className="input_icon">
            <img src="./images/Search.png" />
            <input placeholder="Search essentials, groceries and more..." />
            <img src="./images/list.png" />
          </div>
        </div>

        <div className="right">
          <Link to="/auth" className="home-header-link">
            <img src="./images/user.png" alt="" />
            <span>Sign Up/Sign In</span>
          </Link>
            
          <Link to="/products" className="home-header-link">
            <img src="./images/Buy.png" alt="" />
            <span>Products</span>
          </Link>
        </div>
      </header>

      <nav className="home-nav">
        {links.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.title}
          </Link>
        ))}
      </nav>

      <div className="main">
        <div className="btn_box">
          <div>
            <span>Groceries</span>
            <img src="./images/down.png" />
            <img src="./images/down2.png" />
          </div>

          <div>
            <span>Premium Fruits</span>
            <img src="./images/down.png" />
            <img src="./images/down2.png" />
          </div>

          <div>
            <span>Home & Kitchen</span>
            <img src="./images/down.png" />
            <img src="./images/down2.png" />
          </div>

          <div>
            <span>Electronics</span>
            <img src="./images/down.png" />
            <img src="./images/down2.png" />
          </div>

          <div>
            <span>Beauty</span>
            <img src="./images/down.png" />
            <img src="./images/down2.png" />
          </div>

          <div>
            <span>Home Improvement</span>
            <img src="./images/down.png" />
            <img src="./images/down2.png" />
          </div>

          <div>
            <span>Sports, Toys & Luggage</span>
            <img src="./images/down.png" />
            <img src="./images/down2.png" />
          </div>
        </div>
        <div className="group_box">
          <div className="group_left">
            <span>Best Deal Online on smart watches</span>
            <span className="group_title">SMART WEARABLE.</span>
            <span>UP to 80% OFF</span>

            <img src="./images/counts.png" className="counts" />
          </div>

          <div className="group_right">
            <img src="./images/group.png" />
            <img src="./images/watch.png" />
          </div>

          <div className="arrow">
            <img src="./images/left.png" />
          </div>
          <div className="arrow">
            <img src="./images/right.png" />
          </div>
        </div>

        <div className="line">
          <span>
            Grab the best deal on{" "}
            <span style={{ color: "#008ECC" }}>Smartphones</span>{" "}
          </span>
          <div>
            <span>View All</span>
            <img src="./images/right.png" />
          </div>
        </div>
        <div className="line_box">
          <div></div>
          <div></div>
        </div>

        <div className="card_box">
          {loading && cards.length === 0 && <p>Загрузка...</p>}
          {error && <p>Не удалось загрузить товары: {error}</p>}
          {!loading && !error && cards.length === 0 && <p>Товаров пока нет</p>}

          {cards.map((elem) => {
            return (
              <div className="card" key={elem._id}>
                <div className="card_top">
                  {elem.images?.[0] && <img src={`http://localhost:7000/${elem.images[0].replace("./uploads/", "uploads/").replace(/\\/g, "/")}`} alt={elem.name || "Лодка"} />}
                </div>
                <div className="card_bottom">
                  <span>{elem.name}</span>
                  <div>
                    <span>{elem.pricePerDay} ₽ / день</span>
                  </div>
                  <span>{boatCategories.find((category) => category._id === elem.categoryId)?.name || "Категория не указана"}</span>
                  <span>Вместимость: {elem.capacity}</span>
                  <span>Статус: {elem.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="line">
          <span>
            Shop From{" "}
            <span style={{ color: "#008ECC" }}>Top Categoriess</span>{" "}
          </span>
          <div>
            <span>View All</span>
            <img src="./images/right.png" />
          </div>
        </div>
        <div className="line_box">
          <div></div>
          <div></div>
        </div>

        <div className="categories">
          {categories.map((elem) => {
            return (
              <div className="category" key={elem.id}>
                <div>
                  {" "}
                  <img src={elem.image} />
                </div>
                <span>{elem.name}</span>
              </div>
            );
          })}
        </div>

        <div className="line">
          <span>
            Top{" "}
            <span style={{ color: "#008ECC" }}>Electronics Brands</span>{" "}
          </span>
          <div>
            <span>View All</span>
            <img src="./images/right.png" />
          </div>
        </div>
        <div className="line_box">
          <div></div>
          <div></div>
        </div>

        <div className="phones_box">
          <div className="phone iphone">
            <div className="phone_left">
              <div>IPHONE</div>
              <img src="./images/logos/1.png" />
              <span>UP to 80% OFF</span>
            </div>
            <div className="phone_right">
              <img src="./images/phones/1.png" />
              <img src="./images/white.png" />
            </div>
          </div>

          <div className="phone realme">
            <div className="phone_left">
              <div>IPHONE</div>
              <img src="./images/logos/2.png" />
              <span>UP to 80% OFF</span>
            </div>
            <div className="phone_right">
              <img src="./images/phones/2.png" />
              <img src="./images/yellow.png" />
            </div>
          </div>

          <div className="phone xiaomi">
            <div className="phone_left">
              <div>IPHONE</div>
              <img src="./images/logos/3.png" />
              <span>UP to 80% OFF</span>
            </div>
            <div className="phone_right">
              <img src="./images/phones/3.png" />
              <img src="./images/orange.png" />
            </div>
          </div>
        </div>

        <div className="countss">
          <div className="countt_active"></div>
          <div className="countt"></div>
          <div className="countt"></div>
          <div className="countt"></div>
          <div className="countt"></div>
          <div className="countt"></div>
          <div className="countt"></div>
        </div>

        <div className="line">
          <span>
            Daily <span style={{ color: "#008ECC" }}>Essentials</span>{" "}
          </span>
          <div>
            <span>View All</span>
            <img src="./images/right.png" />
          </div>
        </div>
        <div className="line_box">
          <div></div>
          <div></div>
        </div>

        <div className="essentials_box">
          {essentials.map((elem) => {
            return (
              <div className="essential" key={elem.id}>
                <div>
                  <img src={elem.image} />
                </div>
                <div>
                  <span>{elem.category}</span>
                  <span>UP to {elem.discountPercent}% OFF</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>



      <footer>
        <div className="column_box">
          <div className="column">
            <span className="logo">MegaMart</span>

            <div className="contact_block">
              <span className="block_title">Contact Us</span>

              <div className="contact_item">
                <img src="./images/whatsapp.png" alt="" />
                <div className="text_group">
                  <span>Whats App</span>
                  <span>+1 202-918-2132</span>
                </div>
              </div>

              <div className="contact_item">
                <img src="./images/call.png" alt="" />
                <div className="text_group">
                  <span>Call Us</span>
                  <span>+1 202-918-2132</span>
                </div>
              </div>
            </div>

            <div className="app_block">
              <span className="block_title">Download App</span>
              <div className="app_buttons">
                <img src="./images/app_store.png" alt="" />
                <img src="./images/google_play.png" alt="" />
              </div>
            </div>
          </div>

          <div className="column">
            <span className="col_title">Most Popular Categories</span>
            <ul>
              <li>Staples</li>
              <li>Beverages</li>
              <li>Personal Care</li>
              <li>Home Care</li>
              <li>Baby Care</li>
              <li>Vegetables & Fruits</li>
              <li>Snacks & Foods</li>
              <li>Dairy & Bakery</li>
            </ul>
          </div>

          <div className="column">
            <span className="col_title">Customer Services</span>
            <ul>
              <li>About Us</li>
              <li>Terms & Conditions</li>
              <li>FAQ</li>
              <li>Privacy Policy</li>
              <li>E-waste Policy</li>
              <li>Cancellation & Return Policy</li>
            </ul>
          </div>
        </div>

        <div className="footer_bottom">
          <span>© 2022 All rights reserved. Reliance Retail Ltd.</span>
        </div>

        <img className="blue" src="./images/blue.png" alt="" />
      </footer>
    </div>
  );
}


function PageLayout() {
  return (
    <>
      <Link to="/" className="back-home">
        ← На главную
      </Link>
      <Outlet />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<PageLayout />}>
        <Route path="/register" element={<Register />} />
        <Route path="/auth" element={<Login />} />
        <Route path="/home" element={<Profile />} />
        <Route path="/product" element={<Product />} />
        <Route path="/products" element={<Products />} />
        <Route path="/category" element={<Category />} />
        <Route path="/categories" element={<Categories />} />
      </Route>
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}

export default App;
