import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import CategoryList from "./components/CategoryList";
import AddCategory from "./components/AddCategory";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";
import PageNotFound from "./components/PageNotFound";
import PrivateRoute from "./components/global/PrivateRoute";

const App = () => {
    return (
        <>
            <ToastContainer position="top-right" autoClose={7000} />
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />

                {/* Protected layout */}
                <Route element={<PrivateRoute />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="categories" element={<CategoryList />} />
                    <Route path="categories/add" element={<AddCategory />} />
                    <Route path="products" element={<ProductList />} />
                    <Route path="products/add" element={<AddProduct />} />
                </Route>

                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </>
    );
};

export default App;
