import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Members() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [editData, setEditData] = useState({ username: "", email: "" });

  const [trashOpen, setTrashOpen] = useState(false);
  const [trashItems, setTrashItems] = useState([]);

  const fetchMembers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/members/private",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setMembers(res.data || []);
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        toast.error("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
        navigate("/login");
        return;
      }

      toast.error(error.response?.data?.message || "Không tải được members");
    }
  };

  useEffect(() => {
    if (user) fetchMembers();
  }, [user]);

  const fetchTrash = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/members/private/trash",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setTrashItems(res.data || []);
    } catch {
      toast.error("Không tải được thùng rác");
    }
  };

  const handleSoftDelete = async (id) => {
    const ok = window.confirm("Chuyển member vào thùng rác?");
    if (!ok) return;

    try {
      await axios.delete(`http://localhost:5000/api/members/private/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      toast.success("Đã chuyển vào thùng rác");
      await fetchMembers();
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        toast.error("Phiên đăng nhập đã hết hạn");
        navigate("/login");
        return;
      }
      toast.error(error.response?.data?.message || "Xóa thất bại");
    }
  };

  const handleRestore = async (id) => {
    const ok = window.confirm("Khôi phục member này?");
    if (!ok) return;

    try {
      await axios.put(
        `http://localhost:5000/api/members/private/${id}/restore`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success("Khôi phục thành công");
      await fetchMembers();
      await fetchTrash();
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        toast.error("Phiên đăng nhập đã hết hạn");
        navigate("/login");
        return;
      }
      toast.error(error.response?.data?.message || "Khôi phục thất bại");
    }
  };

  const handleToggle = async (id) => {
    const confirmAction = window.confirm("Bạn có chắc muốn thay đổi trạng thái?");
    if (!confirmAction) return;

    try {
      await axios.put(
        `http://localhost:5000/api/members/private/${id}/toggle`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success("Cập nhật trạng thái thành công");
      await fetchMembers();
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        toast.error("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
        navigate("/login");
        return;
      }

      toast.error(error.response?.data?.message || "Cập nhật thất bại");
    }
  };

  const openEditModal = (u) => {
    setEditingMember(u);
    setEditData({ username: u.username, email: u.email });
    setIsEditModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/members/private/${editingMember._id}`,
        { username: editData.username, email: editData.email },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success("Cập nhật member thành công");
      setIsEditModalOpen(false);
      fetchMembers();
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        toast.error("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
        navigate("/login");
        return;
      }
      toast.error(error.response?.data?.message || "Cập nhật thất bại");
    }
  };

  const openModal = (u) => {
    setSelectedMember(u);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  if (!user)
    return (
      <div className="text-center py-20">
        <p className="text-red-600">Bạn cần đăng nhập để xem trang này.</p>
        <Link to="/login" className="text-indigo-600 hover:underline">
          Đăng nhập →
        </Link>
      </div>
    );

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold">Danh sách Members (Quản Lý)</h1>

        <button
          onClick={() => {
            fetchTrash();
            setTrashOpen(true);
          }}
          className="flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          🗑 Thùng rác
        </button>
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Tên</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Trạng thái</th>
            <th className="p-3 text-left">Ngày tạo</th>
            <th className="p-3 text-left">Hành động</th>
          </tr>
        </thead>

        <tbody>
          {members.map((u) => (
            <tr key={u._id} className="border-t">
              <td className="p-3">{u.username}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3">
                <span
                  className={`font-medium ${
                    u.status ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {u.status ? "Hoạt động" : "Không hoạt động"}
                </span>
              </td>
              <td className="p-3">{new Date(u.createdAt).toLocaleString("vi-VN")}</td>

              <td className="p-3 flex gap-3">
                <button
                  onClick={() => openModal(u)}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Xem
                </button>

                <button
                  onClick={() => openEditModal(u)}
                  className="text-indigo-600 hover:underline text-sm"
                >
                  Sửa
                </button>

                <button
                  onClick={() => handleSoftDelete(u._id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Xóa
                </button>

                <button
                  onClick={() => handleToggle(u._id)}
                  className={`hover:underline text-sm ${
                    u.status ? "text-orange-500" : "text-green-600"
                  }`}
                >
                  {u.status ? "Ẩn" : "Hiện"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {trashOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl w-[600px] max-h-[80vh] overflow-y-auto space-y-4">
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
              <p className="text-center text-gray-500 py-8">Thùng rác trống</p>
            ) : (
              <div className="space-y-3">
                {trashItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between border p-4 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold">{item.username}</p>
                      <p className="text-sm text-gray-500">{item.email}</p>
                    </div>
                    <button
                      onClick={() => handleRestore(item._id)}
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

      {isModalOpen && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl w-[700px] max-h-[80vh] overflow-y-auto space-y-6">
            <h2 className="text-xl font-bold">Chi tiết member</h2>

            <div className="w-full border p-4 rounded-lg bg-gray-50 space-y-2">
              <p>
                Tên: <span className="font-medium">{selectedMember.username}</span>
              </p>
              <p>
                Email: <span className="font-medium">{selectedMember.email}</span>
              </p>
              <p>
                Trạng thái:{" "}
                <span
                  className={`font-medium ${
                    selectedMember.status ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {selectedMember.status ? "Hoạt động" : "Không hoạt động"}
                </span>
              </p>
            </div>

            <div className="flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditModalOpen && editingMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Sửa thông tin Member</h2>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Username</label>
                <input
                  type="text"
                  value={editData.username}
                  onChange={(e) => setEditData({ ...editData, username: e.target.value })}
                  className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                >
                  Lưu thay đổi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
