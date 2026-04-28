import { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
    const [firstName, setFirstName] = useState(user.firstName);
    const [lastName, setLastName] = useState(user.lastName);
    const [gender, setGender] = useState(user.gender);
    const [about, setAbout] = useState(user.about);
    const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const [showToast, setShowToast] = useState(false);

   const saveProfile = async () => {
    setError("");
    setLoading(true);
    try {
        const res = await axios.patch(BASE_URL + "/profile/edit", {
            firstName, lastName, gender, about, photoUrl
        }, {
            withCredentials: true
        });

        const userData = res?.data?.data?.user || res?.data?.user || res?.data;
        dispatch(addUser(userData));

        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);

    } catch (err) {
        setError(err.response?.data || err.message);
    } finally {
        setLoading(false);
    }
};

    return (
        <>
            <div className="flex items-center justify-center min-h-screen bg-linear-to-r from-gray-700 to-gray-900">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 m-10">

                    <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                        Edit Profile
                    </h2>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            First Name
                        </label>
                        <input
                            type="text"
                            name="firstName"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                            placeholder="Enter first name"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Last Name
                        </label>
                        <input
                            type="text"
                            name="lastName"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                            placeholder="Enter last name"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Gender
                        </label>
                        <select
                            name="gender"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Photo URL
                        </label>
                        <input
                            type="text"
                            name="photoUrl"
                            value={photoUrl}
                            onChange={(e) => setPhotoUrl(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                            placeholder="Enter image URL"
                        />
                    </div>
                    <div className="mb-5">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            About
                        </label>
                        <textarea
                            name="about"
                            value={about}
                            onChange={(e) => setAbout(e.target.value)}
                            rows="3"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                            placeholder="Write something about yourself..."
                        />
                    </div>
                    {error && (
                        <p className="text-red-500 text-sm mt-2 font-medium">
                            {typeof error === "string" ? error : "Something went wrong"}
                        </p>
                    )}
                    <button
                        disabled={loading}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-semibold transition disabled:opacity-50"
                        onClick={saveProfile}
                    >
                        {loading ? "Saving..." : "Save Changes"}
                    </button>
                </div>
                <UserCard user={{ firstName, lastName, about, photoUrl, gender }} />
            </div>
            {showToast && (
                <div className="toast toast-top toast-center mt-15">
                    <div className="alert alert-success">
                        <span>Profile save successfully.</span>
                    </div>
                </div>)}
        </>
    );
};

export default EditProfile;