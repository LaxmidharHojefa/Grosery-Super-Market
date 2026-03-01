import "./App.css";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  ScrollRestoration,
  Outlet,
} from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home/Home.jsx";
import About from "./pages/About.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import Shop from "./pages/Shop/Shop.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import Contact from "./pages/Contact.jsx";
import MyAccount from "./pages/MyAccount.jsx";
import Checkout from "./pages/Checkout.jsx";
import Cart from "./pages/Cart.jsx";
import AuthChecker from "./pages/AuthChecker.jsx";
import { useAuth } from "./context/AuthContext.jsx";

const RootLayout = () => (
  <>
    <ScrollRestoration />
    <Header />
    <Outlet />
    <Footer />
  </>
);

const PrivateRoute = () => {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) return <div className="py-20 text-center">Checking session...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return <Outlet />;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "blog", element: <Blog /> },
      { path: "blog-details", element: <BlogDetails /> },
      { path: "shop", element: <Shop /> },
      { path: "product/:id", element: <ProductDetails /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <SignUp /> },
      { path: "contact", element: <Contact /> },
      {
        element: <PrivateRoute />,
        children: [
          { path: "myaccount", element: <MyAccount /> },
          { path: "checkout", element: <Checkout /> },
          { path: "cart", element: <Cart /> },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <AuthChecker>
      <RouterProvider router={router} />
    </AuthChecker>
  );
}

export default App;

