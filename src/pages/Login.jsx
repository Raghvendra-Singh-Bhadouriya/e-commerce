import React,{ useReducer, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
    email: "",
    password: ""
}

const reducer = (state, action) => {
    switch (action.type) {
        case "SET_FIELD":
            return{
                ...state,
                [action.name]: action.value
            }
        case "RESET":
            return initialState;
        default:
            state;
    }
}

const Login = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState);
    const [ error, setError ] = useState("");
    const navigate = useNavigate();

    function handleChange(e){
        setError("");
        dispatch({
            type: "SET_FIELD",
            name: e.target.name,
            value: e.target.value
        });
    }

    async function handleSubmit(e){
        e.preventDefault();
        
        try {
            let res = await axios.post("https://e-commerce-bc.onrender.com/login", state);

            
            dispatch({type: "RESET"});
            console.log(res);
            setError("");
            
            if(res.status === 200){
                localStorage.setItem("token", res.data?.token);
                navigate("/");
            }

            alert("LoggedIn successfully");
            
        } catch (error) {
            console.log("Error in LogIn", error.message);
            const msg = error.response?.data?.message
            setError(msg);
        }
    }

    return(
        <>
        <div className="h-screen flex justify-center items-center">
            <div className="w-[40%] p-[2%] shadow-2xl rounded-lg mx-auto my-auto">
                <h1 className="mb-[5%] text-4xl text-blue-500 font-bold text-center underline">LogIn</h1>
                <form onSubmit={handleSubmit}>
                    <label>Email:</label><br/>
                    <input
                    type="email"
                    name="email"
                    value={state.email}
                    placeholder="Enter registered email"
                    onChange={handleChange}
                    className="w-[100%] p-[1%] border border-gray-300 rounded"
                    />
                    <br/>
                    <label>Password:</label><br/>
                    <input
                    type="password"
                    name="password"
                    value={state.password}
                    placeholder="Enter password"
                    onChange={handleChange}
                    className="w-[100%] p-[1%] border border-gray-300 rounded"
                    />
                    <br/>
                    {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
                    <div className="text-center mt-[5%]">
                        <button className="w-[80%] text-center border border-blue-500 text-blue-500 font-bold px-[2%] py-[1%] rounded-full">
                            LogIn
                        </button>
                    </div>
                </form>
                <p className="text-center mt-[2%]">If you don't have an account. <Link to={"/register"}><span className="text-green-500 font-bold">Create One</span></Link></p>
            </div>
        </div>
        </>
    )
}

export default Login;