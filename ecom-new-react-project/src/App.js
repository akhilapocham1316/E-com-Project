import { BrowserRouter, Route, Routes } from "react-router-dom";

import LoginForm from "./components/LoginForm";
import Home from "./components/Home";
import Products from "./components/Products";
import Cart from "./components/Cart";
import NotFound from "./components/NotFound";

import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
// import SignIn from "./components/SignIn";

const App = () => (
  <BrowserRouter>
    <Routes>
      {/* <Route path="/signin" element={<SignIn />}/> */}
      <Route index path="/login" element={<LoginForm />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Route>

      <Route path="*" element={<NotFound />} />
      {/* <Route path="/" element={<ProtectedRoute component={Home} />} /> */}
      {/* <Route path='/' element={<ProtectedRoute> <Home /> </ProtectedRoute>} /> */}
      {/* <ProtectedRoute path="/" element={<Home />} /> */}
    </Routes>
  </BrowserRouter>
);

export default App;
