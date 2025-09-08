import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";

const Logout = () => {
    const { setIsLoggedin } = useContext(AuthContext);
    const navigate = useNavigate();

    async function handleLogout(){
        try {
            const token = localStorage.getItem("token");
            if(token){
                await fetch("https://e-commerce-bc.onrender.com/logout", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                alert("Logged out Successfully")
            }

            localStorage.removeItem("token");
            setIsLoggedin(false);
            navigate("/login");
        } catch (error) {
            console.log("error in Logout", error.message)
        }
    }
    return(
        <>
        <p onClick={handleLogout}
        className="font-bold text-red-500 cursor-pointer"
        >
            Logout
        </p>
        </>
    )
}

export default Logout;