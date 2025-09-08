import React,{ useReducer, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const initialState = {
    loading: false,
    data: [],
    cart: [],
    error: false,
    category: "all",
    sort: "all",
}

const reducer = (state, action) => {
    switch (action.type) {
        case "FETCH_START":
            return{
                ...state,
                loading: true
            }
        case "FETCH_SUCCESS":
            return{
                ...state,
                loading: false,
                data: action.payload
            }
        case "ITEM_ADDED":
            return {
                ...state,
                cart: action.payload.items || [],
            }
        case "FILTER_CATEGORY":
        case "SORT_BY":
            return {
                ...state,
                [action.name]: action.value,
            };
        default:
           state;
    }
}

const Home = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState)

    const token = localStorage.getItem("token");
    const decoded = token ? jwtDecode(token) : null;
    const userId = decoded?.id

    async function fetchData(){
        try {
            dispatch({type: "FETCH_START", loading: true})
            let res = await axios.get(`https://e-commerce-bc.onrender.com/all_products`)
            dispatch({type: "FETCH_SUCCESS", loading: false, payload: res?.data?.data})
            //console.log(res?.data?.data)
        } catch (error) {
            console.log("error in fetching product data", error.message)
        }
    }


    async function addToCart(productId){
        try {
            const res = await axios.post("https://e-commerce-bc.onrender.com/add_cart", {
                user_id: userId,
                productId: productId,
                quantity: 1,
            });

            let data = res?.data?.cart;
            dispatch({ type: "ITEM_ADDED", payload: data });
            //console.log(data);
            alert("Item added successfully");
        } catch (error) {
            console.log("error in adding to cart:", error.response?.data?.message || error.message);
        }
    }

    useEffect(() => {
        fetchData();
    }, [])
    
    // const category = state.category
    // const filteredData = state?.data.filter(item => item.category.toLowerCase() === category.toLocaleLowerCase())
    //                     .sort((a, b) => b.price - a.price)
    //                     //return "all"
    // console.log(filteredData)

    let filteredData = [...state.data];

    if (state.category !== "all") {
        filteredData = filteredData.filter(
        (item) => item.category.toLowerCase() === state.category.toLowerCase()
        );
    }

    if (state.sort === "hightolow") {
        filteredData = filteredData.sort((a, b) => b.price - a.price);
    } else if (state.sort === "lowtohigh") {
        filteredData = filteredData.sort((a, b) => a.price - b.price);
    }

    return(
        <>
        <div className="mt-20 flex p-[2%]">
            {/* <p>Home</p> */}
            <div className="w-[20%] text-center mt-[2%]">
                <p className="text-gray-400 font-bold">Filter By Category</p>
                <select
                name="category"
                value={state.category}
                onChange={(e) => 
                    dispatch({
                        type: "FILTER_CATEGORY", 
                        name: e.target.name, 
                        value: e.target.value
                    })
                }
                className="border border-blue-300 p-2 rounded"
                >
                    <option value="all">All</option>
                    <option value="clothes">Clothes</option>
                    <option value="mobile">Mobile</option>
                    <option value="laptop">Laptop</option>
                    <option value="headphones">Headphones</option>
                    <option value="shoes">Shoes</option>
                    <option value="smartwatch">Smartwatch</option>
                    <option value="camera">Camera</option>
                    <option value="television">Television</option>
                    <option value="bags">Bags</option>
                    <option value="gaming">Gaming</option>
                    <option value="perfume">Perfume</option>
                    <option value="home appliances">Home Appliances</option>
                    <option value="watches">Watches</option>
                    <option value="furniture">Furniture</option>
                    <option value="kitchen appliances">Kitchen Appliances</option>
                    <option value="tablet">Tablet</option>
                </select>

                <p className="mt-[5%] text-gray-400 font-bold">Sort By Price</p>
                <select 
                name="sort"
                value={state.sort}
                onChange={(e) =>
                    dispatch({
                        type: "SORT_BY",
                        name: e.target.name,
                        value: e.target.value,
                    })
                }
                className="border border-blue-300 p-2 rounded"
                >
                    <option value="all">All</option>
                    <option value="hightolow">High to Low</option>
                    <option value="lowtohigh">Low to High</option>
                </select>
            </div>
            <div className="w-[80%]">
                {state.loading ? (
                    <p className="text-center mt-[10%] text-gray-400 h-screen">Data is fetching...</p>
                ) : (
                <div className="grid grid-cols-4 gap-4 ">
                    {filteredData.map((product) => {
                        return(
                            <div key={product._id} className="shadow-2xl rounded-2xl p-[4%]">
                                <div className="w-[100%] border border-gray-300 rounded-2xl">
                                    <img src={product.img}
                                    className="w-[100%] h-[250px] rounded-2xl"
                                    />
                                </div>
                                
                                <div className="mt-[2%]">
                                    <h3 className="text-lg font-bold">{product.productName}</h3>
                                    <p className="text-green-500">Rs. {product.price}</p>
                                    <p className="">{product.category}</p>
                                </div>

                                <div className="text-center mt-[4%]">
                                    {/* <Link to={product._id}> */}
                                        <button
                                        className="w-[80%] border border-red-500 p-[2%] rounded-full text-red-500 font-bold"
                                        onClick={(e) => addToCart(product._id)}
                                        >
                                            Add To Cart
                                        </button>
                                    {/* </Link> */}
                                </div>
                            </div>
                        )
                    })}
                </div>
                )}
            </div>
        </div>
        </>
    )
}

export default Home;