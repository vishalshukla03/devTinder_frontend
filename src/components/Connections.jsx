import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connectionSlice";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connection);
  const [loading, setLoading] = useState(true);

  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });

      dispatch(addConnection(res?.data?.data));
    } catch (err) {
      console.log(
        err.response?.data?.message ||
        err.response?.data ||
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
        <p className="text-lg animate-pulse">Loading connections...</p>
      </div>
    );
  }

  if (!connections || connections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
        <h1 className="text-2xl font-bold text-gray-400 mb-2">
          No Connections 😔
        </h1>
        <p className="text-gray-500">Start connecting with people</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 p-6">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">
        Your Connections
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {connections.map((connection) => {
          const { _id, firstName, lastName, gender, about, photoUrl } = connection;

          return (
            <div
              key={_id}
              className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            >

              <div className="relative h-52 w-full">
                <img
                  src={photoUrl || "https://picsum.photos/300"}
                  className="w-full h-full object-cover"
                  alt="profile"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>

                <div className="absolute bottom-3 left-3 text-white">
                  <h2 className="text-lg font-semibold drop-shadow-md">
                    {firstName} {lastName}
                  </h2>
                </div>
              </div>

              <div className="p-4">
                <p className="text-sm text-gray-500 capitalize">
                  {gender}
                </p>

                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                  {about || "No bio available"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Connections;