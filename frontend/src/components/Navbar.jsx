import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { 
  FiLogOut, 
  FiUserPlus, 
  FiLogIn, 
  FiPlusCircle,
  FiUsers
} from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Đăng xuất thành công!', { icon: '👋' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <span className="text-yellow-300">CURD</span> App
          </Link>
          <Link to="/products">Products</Link>
          <Link to="/members">Members</Link>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="hidden md:block text-sm font-medium">
                  Xin chào, <span className="text-yellow-200">{user.username}</span>
                </span>

                {/* NÚT TẠO product */}
                <Link
                  to="/create-product"
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
                >
                  <FiPlusCircle /> Tạo Product
                </Link>

                {/* 👇 NÚT TẠO MEMBER MỚI */}
                <Link
                  to="/create-member"
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
                >
                  <FiUsers /> Tạo Member
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
                >
                  <FiLogOut /> Đăng xuất
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition"
                >
                  <FiLogIn /> Đăng nhập
                </Link>
                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-white text-indigo-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                  <FiUserPlus /> Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}