import {
  Home,
  About,
  Contact,
  Registration,
  Login,
  Product,
  OneProd,
  Customer,
  Seller,
  Orders,
  Basket,
  VerifyEmail
} from "../../../containers";

export const ROUTING_ITEMS = [
  { path: "/", component: <Home /> },
  { path: "/about", component: <About /> },
  { path: "/contact", component: <Contact /> },
  { path: "/sign-up", component: <Registration /> },
  { path: "/sign-in", component: <Login /> },
  { path: "/products", component: <Product /> },
  { path: "/product/:id", component: <OneProd /> },
  { path: "/profile/customer", component: <Customer /> },
  { path: "/profile/seller", component: <Seller /> },
  { path: "/profile/seller/patverner", component: <Orders /> },
  { path: "/busket", component: <Basket /> },
  {path:"/verify-email", component:<VerifyEmail/>}
];
