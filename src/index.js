
import * as React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import "./index.css";
import App from "./App";
import AllShop from "./Shop/AllShop";
import { AllData } from "./Data/AllData";
import { store } from "./Store/Store";
import { Provider } from "react-redux";
import AllShopDetails from "./Pages/ShopDetails/AllShopDetails";
import AllShopinCart from "./Pages/ShopingCart/AllShopinCart";
import AllCheckOut from "./Pages/checkOut/AllCheckOut";
import AllBlogDeteailes from "./Pages/BlogDetailes/AllBlogDetailes";
import AllBlog from "./Blog/AllBlog";
import AllContact from "./Contact/AllContact";
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <App />
      </div>
    ),
  },
  {
    path: "shop",
    element: <div><AllShop /></div>,
  },
  {
    path: "shopdetails",
    element: <div><AllShopDetails /></div>,
  },
  {
    path: "shopingcart",
    element: <div><AllShopinCart /></div>,
  },
  {
    path: "checkout",
    element: <div><AllCheckOut /></div>,
  },
  {
    path: "blogdeatiles",
    element: <div><AllBlogDeteailes /></div>,
  },
  {
    path: "blog",
    element: <div><AllBlog /></div>,
  },
  {
    path: "contact",
    element: <div><AllContact /></div>,
  },
]);

createRoot(document.getElementById("root")).render(
  <AllData>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </AllData >


);



