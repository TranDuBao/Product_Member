import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    content: "",
    price: "",
  });

  const [trashOpen, setTrashOpen] = useState(false);
  const [trashItems, setTrashItems] = useState([]);

  const { user } = useAuth();

  const formatPrice = (value) => {
    const numericValue = Number(value || 0);
    return numericValue.toLocaleString("vi-VN");
  };

  // ================= FETCH =================
  const fetchProducts = async () => {
    try {
      setLoading(true);

      let res;

      if (user) {
        const token = localStorage.getItem("token");

        res = await axios.get(
          "http://localhost:5000/api/products/private/all",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        res = await axios.get("http://localhost:5000/api/products");
      }

      setProducts(res.data || []);
    } catch (err) {
      const msg =
        err.response?.data?.message || "Không tải được dữ liệu";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [user]);

  // ================= FETCH TRASH =================
  const fetchTrash = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/products/private/trash",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTrashItems(res.data || []);
    } catch {
      toast.error("Không tải được thùng rác");
    }
  };

  // ================= OPEN EDIT =================
  const openEditModal = (product) => {
    if (product.created_by?._id !== user?._id) {
      toast.error("Bạn không có quyền sửa");
      return;
    }

    setEditingProduct(product);
    setFormData({
      name: product.name,
      content: product.content || "",
      price: String(product.price ?? ""),
    });

    setIsModalOpen(true);
  };

  // ================= XÓA MỀM =================
  const handleSoftDelete = async (product) => {
    if (String(product.created_by?._id) !== String(user?._id)) {
      toast.error("Bạn không có quyền xóa");
      return;
    }

    const ok = window.confirm(
      "Chuyển sản phẩm vào thùng rác?"
    );
    if (!ok) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `http://localhost:5000/api/products/${product._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Đã chuyển vào thùng rác");
      fetchProducts();
    } catch {
      toast.error("Xóa thất bại");
    }
  };

  // ================= UPDATE =================
  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/products/${editingProduct._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Cập nhật thành công");
      setIsModalOpen(false);
      fetchProducts();
    } catch (err) {
      toast.error("Cập nhật thất bại");
    }
  };

  // ================= ẨN/HIỆN =================
  const handleToggle = async (product) => {
    if (String(product.created_by?._id) !== String(user?._id)) {
      toast.error("Bạn không có quyền thay đổi trạng thái");
      return;
    }

    const ok = window.confirm("Bạn có chắc muốn thay đổi trạng thái?");
    if (!ok) return;

    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `http://localhost:5000/api/products/${product._id}/toggle`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Cập nhật trạng thái thành công");
      fetchProducts();
    } catch {
      toast.error("Cập nhật thất bại");
    }
  };

  // ================= KHÔI PHỤC TỪ TRASH =================
  const handleRestore = async (item) => {
    const ok = window.confirm("Khôi phục sản phẩm này?");
    if (!ok) return;

    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `http://localhost:5000/api/products/${item._id}/restore`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Khôi phục thành công");
      fetchProducts();
      fetchTrash();
    } catch {
      toast.error("Khôi phục thất bại");
    }
  };

  // ================= RENDER =================
  if (loading)
    return (
      <div className="text-center py-20 text-gray-600">
        Đang tải...
      </div>
    );

  if (error)
    return (
      <div className="text-center py-20 text-red-600">
        {error}
      </div>
    );

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-3xl font-bold">
          {user
            ? "Danh sách Products (Quản lý)"
            : "Danh sách Products"}
        </h1>

        {user && (
          <button
            onClick={() => {
              fetchTrash();
              setTrashOpen(true);
            }}
            className="flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            🗑 Thùng rác
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="text-center text-gray-600 py-10">
          Chưa có product nào.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white p-6 rounded-lg shadow"
            >
            <div className="flex items-center justify-between">

              <h2 className="text-xl font-semibold">
                {product.name}
              </h2>

              <div className="flex items-center gap-2">
                <span
                  className={`w-3 h-3 rounded-full ${
                    product.status ? "bg-green-500" : "bg-red-500"
                  }`}
                ></span>

                <span
                  className={`text-sm font-medium ${
                    product.status ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {product.status ? "Đang hoạt động" : "Ngưng hoạt động"}
                </span>
              </div>

            </div>

              

              <p className="text-sm text-gray-500 mt-2">
                Tạo bởi:{" "}
                {product.created_by?.username || "Không rõ"}
              </p>

              <p className="text-sm font-semibold text-indigo-700 mt-1">
                Giá: {formatPrice(product.price)} đ
              </p>

              <p className="text-xs text-gray-400">
                {new Date(
                  product.createdAt
                ).toLocaleDateString("vi-VN")}
              </p>

              <div className="flex gap-4 mt-4">
                {user && (
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Chi tiết
                  </button>
                )}

                {user && (
                  <>
                    <button
                      onClick={() => openEditModal(product)}
                      className="text-indigo-600 text-sm hover:underline"
                    >
                      Sửa
                    </button>

                    <button
                      onClick={() => handleSoftDelete(product)}
                      className="text-red-600 text-sm hover:underline"
                    >
                      Xóa
                    </button>

                    <button
                      onClick={() => handleToggle(product)}
                      className={`text-sm hover:underline ${
                        product.status
                          ? "text-orange-500"
                          : "text-green-600"
                      }`}
                    >
                      {product.status ? "Ẩn" : "Hiện"}
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!user && (
        <div className="text-center mt-10">
          <Link
            to="/login"
            className="text-indigo-600 hover:underline"
          >
            Đăng nhập để quản lý product →
          </Link>
        </div>
      )}

      {/* ===== MODAL EDIT ===== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-xl w-[800px] max-h-[85vh] overflow-y-auto space-y-5">
            <h2 className="text-xl font-bold">
              Chỉnh sửa Product
            </h2>

            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              className="w-full border p-2 rounded"
            />

            <textarea
              value={formData.content}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  content: e.target.value,
                })
              }
              className="w-full border p-3 rounded-lg h-72 resize-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
              type="number"
              min="0"
              step="1000"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: e.target.value,
                })
              }
              className="w-full border p-2 rounded"
              placeholder="Giá sản phẩm"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Hủy
              </button>

              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-indigo-600 text-white rounded"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL THÙNG RÁC ===== */}
      {trashOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl w-[700px] max-h-[80vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">🗑 Thùng rác</h2>
              <button
                onClick={() => setTrashOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
              >
                ✕
              </button>
            </div>

            {trashItems.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                Thùng rác trống
              </p>
            ) : (
              <div className="space-y-3">
                {trashItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between border p-4 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-indigo-700 font-medium">
                        Giá: {formatPrice(item.price)} đ
                      </p>
                      <p className="text-sm text-gray-500">
                        Tạo bởi: {item.created_by?.username || "Không rõ"}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRestore(item)}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                    >
                      Khôi phục
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== MODAL DETAIL ===== */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

            <div className="bg-white p-8 rounded-xl w-[700px] max-h-[80vh] overflow-y-auto space-y-6">

              <h2 className="text-xl font-bold">
                {selectedProduct.name}
              </h2>

              <div className="w-full border p-4 rounded-lg bg-gray-50">
                <p className="text-gray-700 whitespace-pre-line break-words leading-relaxed">
                  {selectedProduct.content || "Không có nội dung"}
                </p>
              </div>

              <p className="text-base font-semibold text-indigo-700">
                Giá: {formatPrice(selectedProduct.price)} đ
              </p>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Đóng
                </button>
              </div>

            </div>

          </div>
        )}
    </div>
  );
}