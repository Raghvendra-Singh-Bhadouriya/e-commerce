import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import Logout from "../pages/Logout";

const Navbar = () => {

   const { isLoggedin } = useContext(AuthContext);

    return(
        <>
        <nav className="w-[100%] p-[1%] fixed z-50 top-0 bg-gray-300/50 backdrop-blur-sm shadow-2xl">
            <div className="flex justify-between">
                <Link to={"/"}>
                    <h1 className="text-4xl font-bold">E-commerce</h1>
                </Link>
                <div className="flex justify-center justify-evenly w-[20%] my-auto">
                    {isLoggedin ? (
                        <Logout />
                    ):(
                        <Link to={"/login"}>
                            <p className="font-bold text-blue-500">Login</p>
                        </Link>
                    )}
                    <Link to={"/cart"}>
                        <p className="font-bold">🛒Cart</p>
                    </Link>
                </div>
            </div>
        </nav>
        </>
    )
}

export default Navbar;