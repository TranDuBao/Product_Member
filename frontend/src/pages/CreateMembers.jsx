import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CreateMembers = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleCreate = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Mật khẩu không khớp");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/members/private",
        {
          username: formData.username,
          email: formData.email,
          password: formData.password,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success("Tạo member thành công");
      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        toast.error("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
        navigate("/login");
        return;
      }

      toast.error(error.response?.data?.message || "Tạo member thất bại");
    }
  };

  if (!user)
    return (
      <div className="text-center py-20">
        <p className="text-red-600">Bạn cần đăng nhập để tạo member.</p>
        <Link to="/login" className="text-indigo-600 hover:underline">
          Đăng nhập →
        </Link>
      </div>
    );

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Tạo Member mới</h1>

      <form onSubmit={handleCreate} className="space-y-4 bg-white p-6 shadow rounded">
        <input
          type="text"
          placeholder="Username"
          value={formData.username}
          onChange={(e) =>
            setFormData({
              ...formData,
              username: e.target.value,
            })
          }
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({
              ...formData,
              password: e.target.value,
            })
          }
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="password"
          placeholder="Xác nhận Password"
          value={formData.confirmPassword}
          onChange={(e) =>
            setFormData({
              ...formData,
              confirmPassword: e.target.value,
            })
          }
          className="border p-2 w-full rounded"
          required
        />

        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">
          Tạo Member
        </button>
      </form>
    </div>
  );
};

export default CreateMembers;
