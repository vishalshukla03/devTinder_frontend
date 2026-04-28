import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/feedSlice";

const defaultProfile = "./defaultProfile.png";

const UserCard = ({ user }) => {
  const { _id, firstName, lastName, gender, about, photoUrl } = user;

  const [actionLoading, setActionLoading] = useState(null);
  const [showLike, setShowLike] = useState(false);
  const dispatch = useDispatch();

  const reviewFeed = async (status, id) => {
    try {
      setActionLoading(id);

      if (status === "interested") {
        setShowLike(true);

        setTimeout(() => {
          setShowLike(false);
        }, 200);
      }

      await axios.post(
        `${BASE_URL}/request/send/${status}/${id}`,
        {},
        { withCredentials: true }
      );
      dispatch(removeFeed(_id));

    } catch (err) {
      console.log(
        err.response?.data?.message ||
        err.response?.data ||
        "Something went wrong"
      );
    } finally {
      setActionLoading(null);
    }
  };


  return (
    <div className="w-80 flex flex-col rounded-3xl overflow-hidden shadow-md bg-white/90 backdrop-blur-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300">

      <div className="relative h-72 w-full">

        <img
          src={photoUrl || defaultProfile}
          alt={`${firstName} ${lastName}`}
          className="w-full h-full object-cover"
        />

        {showLike && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-6xl animate-like">❤️</span>
          </div>
        )}

        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute bottom-4 left-4 text-white">
          <h2 className="text-xl font-bold">
            {firstName} {lastName}
          </h2>
          <p className="text-sm capitalize">{gender}</p>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <p className="text-sm text-gray-600 line-clamp-3">
          {about || "No bio available"}
        </p>

        <div className="flex gap-3 mt-auto pt-4">
          <button
            disabled={actionLoading === _id}
            onClick={() => reviewFeed("ignored", _id)}
            className="flex-1 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Ignore
          </button>

          <button
            disabled={actionLoading === _id}
            onClick={() => reviewFeed("interested", _id)}
            className="flex-1 py-2 rounded-xl bg-linear-to-r from-orange-500 to-pink-500 text-white font-medium hover:scale-105 transition"
          >
            Interested 
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;