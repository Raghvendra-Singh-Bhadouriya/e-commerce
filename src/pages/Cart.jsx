import React, { useEffect, useReducer} from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const initialState = {
    loading: false,
    data: [],
    error: false
}

const reducer = (state, action) => {
    switch (action.type) {
        case "FETCH_START":
            return{
                ...state,
                loading: true,
                error: false
            }
        case "FETCH_SUCCESS":
            return{
                ...state,
                loading: false,
                data: action.payload
            }
        case "REMOVE_ITEM":
            return {
                ...state,
                data: state.data.filter((item) => item.productId._id !== action.payload)
            };
        default:
           return state;
    }
}

const Cart = () => {

    const [ state, dispatch ] = useReducer(reducer, initialState)

    const token = localStorage.getItem("token");
    const decoded = token ? jwtDecode(token) : null;
    const userId = decoded?.id

    async function fetchCartData(id){
        try {
            dispatch({type: "FETCH_START", loading: true, error: false})
            let res = await axios.get(`https://e-commerce-bc.onrender.com/cart/${id}`)

            const data = res?.data?.cart?.items
            dispatch({type: "FETCH_SUCCESS", loading: false, payload: data})
            console.log("Cart data:", data)
        } catch (error) {
            console.log("Error in fetch cart data: ", error.message)
        }
    }

    async function handleRemoveProduct(productId){
        try {
            await axios.delete("https://e-commerce-bc.onrender.com/cart/delete", {
                data: { user_id: userId, productId }
            });

        // update state locally
            dispatch({ type: "REMOVE_ITEM", payload: productId });
            console.log("Item removed successfully");
        } catch (error) {
            console.log("Error removing item:", error.message);
        }
    }

    async function handlePurchase(productId){
        try {
            await axios.delete("https://e-commerce-bc.onrender.com/cart/delete", {
                data: { user_id: userId, productId }
            });

        // update state locally
            dispatch({ type: "REMOVE_ITEM", payload: productId });
            console.log("Item purchased successfully");
            alert("product purchased successfully");
        } catch (error) {
            console.log("Error purchasing item:", error.message);
        }
    }

    useEffect(() => {
        if (userId) fetchCartData(userId);
    }, [userId])

    return(
        <>
        <div className="h-screen w-[80%] m-auto mt-20">
            <h2 className="text-xl font-bold mb-4">My Cart</h2>
            {state.loading && <p>Loading...</p>}
            {state.data?.length === 0 && <p>Your cart is empty.</p>}
            <div className="grid grid-cols-4 gap-4">
                {state.data?.map((item) => (
                    <div key={item.productId._id} className="p-4 rounded-2xl shadow-2xl">
                        <div className="w-[100%] border border-gray-300 rounded-2xl">
                            <img src={item.productId.img}
                            className="w-[100%] h-[250px] rounded-2xl"
                            />
                        </div>

                        <div className="mt-[2%]">
                            <h3 className="text-lg font-bold">{item.productId.productName}</h3>
                            <p className="text-green-500">Price: Rs. {item.productId.price}</p>
                            <p>Quantity: {item.quantity}</p>
                            <p>{item.productId.description}</p>
                        </div>
                        <hr className="text-gray-300 mt-[5%]"/>
                        <div className="flex justify-between mt-[5%]">
                            <button 
                            className="border border-red-500 text-red-500 font-bold px-[5%] py-[2%] rounded-full"
                            onClick={() => handleRemoveProduct(item.productId._id)}
                            >
                                Remove
                            </button>
                            <button
                            onClick={() => handlePurchase(item.productId._id)}
                            className="border border-green-500 text-green-500 font-bold px-[5%] py-[2%] rounded-full"
                            >
                                Purchase
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        </>
    )
}

export default Cart;