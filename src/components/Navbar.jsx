import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";
import axios from "axios";

const Navbar = () => {
    const user = useSelector((store) => store.user)
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = async () => {
        try {
           await axios.post(BASE_URL + "/logout", {}, {
                withCredentials: true
        });
        dispatch(removeUser());
        return navigate("/login");
    }catch (err) {
        console.error(err);
    }
}

return (
    <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1 items-center">
            <Link to="/" className="btn btn-ghost text-xl">DevTinder</Link>
        </div>
        {user && (<div className="flex gap-2 items-center">

            <p>Welcome, {user.firstName}</p>
            <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                    <div className="w-10 rounded-full">
                        <img
                            alt="profile"
                            src={user.photoUrl} />
                    </div>
                </div>
                <ul
                    tabIndex="-1"
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li>
                        <Link to="/profile" className="justify-between">
                            Profile
                            <span className="badge">New</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/connections" className="justify-between">
                            Connections
                        </Link>
                    </li>
                    <li>
                        <Link to="/requests" className="justify-between">
                            Requests
                        </Link>
                    </li>
                    <li><a onClick={handleLogout}>Logout</a></li>
                </ul>
            </div>
        </div>)}
    </div>
)
}

export default Navbar;