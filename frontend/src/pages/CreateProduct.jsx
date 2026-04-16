import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function CreateProduct() {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [price, setPrice] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/products/private",
        {
          name,
          content,
          price,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Tạo product thành công!");
      navigate("/products");

    } catch (error) {
      toast.error("Tạo product thất bại");
    }
  };

  if (!user) {
    return <div className="text-center mt-20">Bạn phải đăng nhập</div>;
  }

  return (
    <div className="max-w-md mx-auto mt-10 mb-10 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Tạo Product</h2>

      <form onSubmit={handleSubmit}>
        
        {/* Title */}
        <input
          type="text"
          placeholder="Tên Product"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          required
        />

        {/* Content */}
        <textarea
          placeholder="Mô tả sản phẩm..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border p-2 rounded mb-4 h-32"
        />

        <input
          type="number"
          min="0"
          step="1000"
          placeholder="Giá sản phẩm"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          required
        />

        <button className="bg-indigo-600 text-white px-4 py-2 rounded w-full">
          Tạo mới
        </button>

      </form>
    </div>
  );
}