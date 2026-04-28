import { Navigate, Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { addUser } from "../utils/userSlice";
import Footer from "./Footer";
import { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";

const Body = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const userData = useSelector((store) => store.user);

    const fetchUser = async () => {
        if (userData) return;
        try {
            const res = await axios.get(BASE_URL + "/profile/view", {
                withCredentials: true
            });
            dispatch(addUser(res.data.user || res.data));
        } catch (err) {
          console.error("API Error:", err.response?.data || err.message);
            if (err.response?.status === 401) {
                navigate("/login");
            }
        }
    }
    useEffect(() => {
        fetchUser();
    }, []);

    return (<>
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="grow">
                <Outlet />
            </main>
            <Footer />
        </div>

    </>)
}


export default Body;