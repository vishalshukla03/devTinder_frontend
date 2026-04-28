import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        gender: "",
        emailId: "",
        password: "",
    });
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            if (isLogin) {
                const res = await axios.post(BASE_URL + "/login", {
                    emailId: formData.emailId,
                    password: formData.password
                }, {
                    withCredentials: true,
                });
                dispatch(addUser(res.data.user));
                return navigate("/");

            } else {
                const res = await axios.post(BASE_URL + "/signup", {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    gender: formData.gender,
                    emailId: formData.emailId,
                    password: formData.password
                }, {
                    withCredentials: true
                });

                const user = res.data;
                dispatch(addUser(user));
                setShowToast(true);
                setTimeout(() => {
                    navigate("/profile");
                }, 1200);
            }
            setError("");
            

        } catch (err) {
            const errorMsg =
                err.response?.data?.message ||   // if object
                err.response?.data ||            // if string
                "Something went wrong";

            setError(errorMsg); console.log(err.response?.data);
        }
    };

    return (
        <>
            <div className="flex items-center justify-center min-h-screen bg-linear-to-r from-orange-500 to-red-500 px-4">
                <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                        {isLogin ? "Welcome Back 👋" : "Create an Account"}
                    </h1>

                    <p className="text-center text-gray-500 mb-8">
                        {isLogin
                            ? "Sign in to continue"
                            : "Join and start exploring people around you"}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {!isLogin && (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        First Name
                                    </label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none"
                                        placeholder="e.g., Priya"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Last Name
                                    </label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none"
                                        placeholder="e.g., Sharma"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Gender
                                    </label>
                                    <select
                                        id="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none"
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>
                        )}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <input
                                type="emailId"
                                id="emailId"
                                value={formData.emailId}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div className="relative">

                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 focus:ring-2 focus:ring-orange-500 outline-none"
                                placeholder="Enter your password"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-10 text-gray-500 hover:text-gray-700"
                            >
                                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                            </button>
                        </div>

                        {error && (
                            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition"
                        >
                            {isLogin ? "Login" : "Sign Up"}
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <p className="text-gray-600">
                            {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
                            <button
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    setError("");
                                }}
                                className="text-orange-500 font-semibold hover:underline"
                            >
                                {isLogin ? "Sign up" : "Login"}
                            </button>
                        </p>

                        {isLogin && (
                            <p className="mt-2 text-sm text-gray-500 hover:text-orange-500 cursor-pointer">
                                Forgot Password?
                            </p>
                        )}
                    </div>
                </div>
            </div>
            {showToast && (
                <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50">
                    <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
                        Sign up successfully 🎉
                    </div>
                </div>
            )}
        </>
    );
};

export default Login;