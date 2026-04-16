import bg from "../assets/MU.jpg";
const Home = () => {
  return (
    <div
      className="relative h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      {/* Overlay tối */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Nội dung */}
      <div className="relative text-center text-white z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Hello anh em Manchester United
        </h1>
        <p className="text-lg md:text-xl">
          Chào mừng đến với SVD Old Trafford
        </p>
      </div>
    </div>
  );
};

export default Home;










// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import { Link } from "react-router-dom";
// import toast from "react-hot-toast";

// export default function Home() {
//   const [Notes, setNotes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingnote, setEditingnote] = useState(null);
//   const [formData, setFormData] = useState({
//     name: "",
//   });

//   const { user } = useAuth();

//   const fetchNotes = async () => {
//   try {
//     setLoading(true);

//     let res;

//     if (user) {
//       const token = localStorage.getItem("token");

//       res = await axios.get(
//         "http://localhost:5000/api/Notes/private/all",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//     } else {
//       res = await axios.get(
//         "http://localhost:5000/api/Notes"
//       );
//     }

//     setNotes(res.data || []);
//   } catch (err) {
//     const msg =
//       err.response?.data?.message || "Không tải được dữ liệu";
//     setError(msg);
//     toast.error(msg);
//   } finally {
//     setLoading(false);
//   }
// };

//   useEffect(() => {
//     fetchNotes();
//   }, [user]);

//   // ===== MỞ MODAL =====
//   const openEditModal = (note) => {
//     setEditingnote(note);
//     setFormData({
//       name: note.name,
//     });
//     setIsModalOpen(true);
//   };
//   // ===== DELETE =====
//   const handleDelete = async (id) => {
//   const confirmDelete = window.confirm("Bạn có chắc muốn xóa?");

//   if (!confirmDelete) return;

//   await axios.delete(
//     `http://localhost:5000/api/Notes/${id}`,
//     {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("token")}`
//       }
//     }
//   );

//   fetchNotes();
// };

//   // ===== UPDATE =====
//   const handleUpdate = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       await axios.put(
//         `http://localhost:5000/api/Notes/${editingnote._id}`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       toast.success("Cập nhật thành công");
//       setIsModalOpen(false);
//       fetchNotes();
//     } catch (err) {
//       toast.error("Cập nhật thất bại");
//     }
//   };

//   // ===== SOFT DELETE =====
//   const handleToggle = async (id) => {
//     const confirmAction = window.confirm(
//       "Bạn có chắc muốn thay đổi trạng thái không?"
//     );

//     if (!confirmAction) return;

//     try {
//       const token = localStorage.getItem("token");

//       await axios.patch(
//         `http://localhost:5000/api/Notes/${id}/toggle`,
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       toast.success("Cập nhật trạng thái thành công");
//       fetchNotes();
//     } catch (error) {
//       toast.error("Cập nhật thất bại");
//     }
//   };

//   if (loading)
//     return (
//       <div className="text-center py-20 text-gray-600">
//         Đang tải...
//       </div>
//     );

//   if (error)
//     return (
//       <div className="text-center py-20 text-red-600">
//         {error}
//       </div>
//     );

//   return (
//     <div className="space-y-8">
//       <h1 className="text-3xl font-bold text-center">
//         {user
//           ? "Danh sách Notes (Quản lý)"
//           : "Danh sách Notes"}
//       </h1>

//       {Notes.length === 0 ? (
//         <div className="text-center text-gray-600 py-10">
//           Chưa có danh mục nào.
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {Notes.map((cat) => (
//             <div
//               key={cat._id}
//               className="bg-white p-6 rounded-lg shadow"
//             >
//               {/* ===== TÊN + TRẠNG THÁI ===== */}
//               <div className="flex items-center justify-between">
//                 <h2 className="text-xl font-semibold">
//                   {cat.name}
//                 </h2>

//                 <div className="flex items-center gap-2">
//                   <span
//                     className={`w-3 h-3 rounded-full ${
//                       cat.status
//                         ? "bg-green-500"
//                         : "bg-red-500"
//                     }`}
//                   ></span>

//                   <span
//                     className={`text-sm font-medium ${
//                       cat.status
//                         ? "text-green-600"
//                         : "text-red-600"
//                     }`}
//                   >
//                     {cat.status
//                       ? "Đang hoạt động"
//                       : "Ngưng hoạt động"}
//                   </span>
//                 </div>
//               </div>

//               {/* ===== NGƯỜI TẠO ===== */}
//               <p className="text-sm text-gray-500 mt-2">
//                 Tạo bởi:{" "}
//                 {cat.created_by?.username || "Không rõ"}
//               </p>

//               <p className="text-xs text-gray-400">
//                 {new Date(cat.createdAt).toLocaleDateString(
//                   "vi-VN"
//                 )}
//               </p>

//               {user && (
//                 <div className="flex gap-4 mt-4">
//                   <button
//                     onClick={() => openEditModal(cat)}
//                     className="text-indigo-600 text-sm hover:underline"
//                   >
//                     Sửa
//                   </button>

//                   <button onClick={() => handleDelete(note._id)}>
//                     Xóa
//                   </button>

//                   <button
//                     onClick={() => handleToggle(cat._id)}
//                     className={`text-sm ${
//                       cat.status
//                         ? "text-red-600"
//                         : "text-green-600"
//                     } hover:underline`}
//                   >
//                     {cat.status ? "Ẩn" : "Hiện"}
//                   </button>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}

//       {!user && (
//         <div className="text-center mt-10">
//           <Link
//             to="/login"
//             className="text-indigo-600 hover:underline"
//           >
//             Đăng nhập để quản lý danh mục →
//           </Link>
//         </div>
//       )}

//       {/* ===== MODAL ===== */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg w-96 space-y-4">
//             <h2 className="text-xl font-bold">
//               Chỉnh sửa note
//             </h2>

//             <input
//               type="text"
//               value={formData.name}
//               onChange={(e) =>
//                 setFormData({
//                   ...formData,
//                   name: e.target.value,
//                 })
//               }
//               className="w-full border p-2 rounded"
//             />

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="px-4 py-2 bg-gray-300 rounded"
//               >
//                 Hủy
//               </button>

//               <button
//                 onClick={handleUpdate}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded"
//               >
//                 Lưu
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }