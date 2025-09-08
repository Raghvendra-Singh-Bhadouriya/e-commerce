import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Cart from "../pages/Cart";
import PrivateRoute from "./PrivateRoute";

const AllRoutes = () => {
    return(
        <>
        <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/cart" element={
                                    <PrivateRoute>
                                        <Cart />
                                    </PrivateRoute>
                                }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
        </Routes>
        </>
    )
}

export default AllRoutes;