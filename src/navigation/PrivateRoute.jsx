import React,{useContext} from "react";
import { AuthContext } from "../context/authContext";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {

    const { isLoggedin } = useContext(AuthContext);

    if(!isLoggedin){
        return <Navigate to={"/login"} replace/>
    }


    return children

}

export default PrivateRoute;