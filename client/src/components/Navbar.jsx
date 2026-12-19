import { Link, useNavigate } from "react-router";
import { axiosInstance } from "../utils/axios";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { auth, setAuth } = useAuth();
  console.log("Navbar :", auth);
  const handleLogout = async () => {
    try {
      await axiosInstance.post("/auth/logout");
      setAuth(null);
      navigate("/login"); // Redirect to login after logout
    } catch (error) {
      console.error("Logout failed", error);
    }
  };
  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white mr-4">
          Home
        </Link>
        <div>{auth?.user?.username}</div>
        <div>
          {auth?.accessToken ? (
            <>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-white mr-4">
                Login
              </Link>
              <Link to="/register" className="text-white">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
