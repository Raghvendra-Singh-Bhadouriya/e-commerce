import { useState, createContext, useEffect } from "react";

export const AuthContext = createContext();

export const AuthContextProvider = ({children}) => {
    const [ isLoggedin, setIsLoggedin ] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if(token){
            setIsLoggedin(true);
        }else{
            setIsLoggedin(false);
        }
    }, [])

    return(
        <AuthContext.Provider value={{ isLoggedin, setIsLoggedin }}>
            {children}
        </AuthContext.Provider>
    )
}