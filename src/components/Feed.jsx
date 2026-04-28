import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import UserCard from "./UserCard";
import { addFeed, removeFeed } from "../utils/feedSlice";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

const Feed = () => {
    const feed = useSelector((store) => store.feed);
    const user = useSelector((store) => store.user);
    const dispatch = useDispatch();
    const hasFetched = useRef(false);
    const [actionLoading, setActionLoading] = useState(null);

    const getFeed = async () => {
        try {
            console.log("📡 Fetching feed...");
            const res = await axios.get(BASE_URL + "/feed", { withCredentials: true });
            console.log("✅ Feed received:", res.data.data);
            dispatch(addFeed(res.data.data));
        } catch (err) {
            const errorMsg =
                err.response?.data?.message ||
                err.response?.data ||
                "Something went wrong";
            console.error("❌ Feed Error:", errorMsg);
        }
    }

    useEffect(() => {
        console.log("🔄 Feed useEffect running, hasFetched:", hasFetched.current);
        if (!hasFetched.current) {
            hasFetched.current = true;
            getFeed();
        }
    }, [dispatch]);

    const filteredFeed = feed?.filter(feedUser => feedUser._id !== user?._id) || [];



    if (!filteredFeed || filteredFeed.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
                <h1 className="text-2xl font-bold text-gray-400 mb-2">
                    No new users found! 😔
                </h1>
                <p className="text-gray-500">Come back later for more matches</p>
            </div>
        );
    }

    const currentUser = filteredFeed[0];

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 py-10 px-4">
            <div className="mb-8">
                <UserCard user={currentUser} />
            </div>
        </div>
    );
}

export default Feed;