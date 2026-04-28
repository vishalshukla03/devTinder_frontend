import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, removeRequest } from "../utils/requestSlice";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const defaultProfile = "./defaultProfile.png";

const Requests = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [showLike, setShowLike] = useState(null);

    const requests = useSelector((store) => store.requests);

    const reviewRequest = async (status, id) => {
        try {
            setActionLoading(id);

            if (status === "accepted") {
                setShowLike(id);
                setTimeout(() => setShowLike(null), 800);
            }

            await axios.post(
                `${BASE_URL}/request/review/${status}/${id}`,
                {},
                { withCredentials: true }
            );

            setTimeout(() => {
                dispatch(removeRequest(id));
            }, 500);

        } catch (err) {
            console.error(
                err.response?.data?.message || "Something went wrong"
            );
        } finally {
            setTimeout(() => setActionLoading(null), 500);
        }
    };

    const fetchRequest = async () => {
        try {
            const res = await axios.get(
                `${BASE_URL}/user/requests/received`,
                { withCredentials: true }
            );
            dispatch(addRequests(res?.data?.data));
        } catch (err) {
            console.error("Fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequest();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-black text-white">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="animate-pulse">Loading requests...</p>
                </div>
            </div>
        );
    }

    if (!requests || requests.length === 0) {
        return (
            <div className="flex flex-col justify-center items-center h-screen bg-black text-gray-400 text-center px-4">
                <div className="text-5xl mb-4">😔</div>
                <h1 className="text-2xl font-semibold mb-2">
                    No Requests
                </h1>
                <p className="text-sm text-gray-500">
                    No one has sent you a request yet
                </p>
                 <Link to="/" className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
                   Discover People</Link> 
                
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-black via-gray-900 to-black flex flex-wrap gap-8 justify-center p-10">
            {requests.map((request) => {
                const user = request.fromUserId;
                if (!user) return null;

                const { _id, firstName, lastName, gender, about, photoUrl } = user;

                return (
                    <div key={_id} className="w-80 h-fit flex flex-col rounded-3xl overflow-hidden shadow-xl bg-white transition-all">

                        <div className="relative aspect-square w-full overflow-hidden">
                            <img
                                src={photoUrl || defaultProfile}
                                alt={firstName}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
                            <div className="absolute bottom-4 left-4 text-white">
                                <h2 className="text-xl font-bold">{firstName}, {lastName}</h2>
                                <p className="text-xs opacity-80 uppercase">{gender}</p>
                            </div>
                        </div>

                        <div className="p-5 space-y-3">
                            <p className="text-sm text-gray-600 line-clamp-2">
                                {about || "No bio available"}
                            </p>

                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={() => reviewRequest("rejected", request._id)}
                                    className="flex-1 py-2 text-sm rounded-xl border border-gray-200 font-semibold"
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => reviewRequest("accepted", request._id)}
                                    className="flex-1 py-2 text-sm rounded-xl bg-linear-to-r from-orange-500 to-pink-500 text-white font-bold"
                                >
                                    Accept
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Requests;