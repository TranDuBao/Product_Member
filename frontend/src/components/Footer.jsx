import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* CỘT 1 - GIỚI THIỆU */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Giới thiệu</h3>
          <p className="text-sm text-white/90 leading-relaxed">
            Hệ thống quản lý giúp bạn quản lý người dùng và danh mục
            một cách dễ dàng, nhanh chóng và hiệu quả.
          </p>
        </div>

        {/* CỘT 2 - CHÍNH SÁCH */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Chính sách</h3>
          <ul className="space-y-2 text-sm text-white/90">
            <li className="hover:text-yellow-300 cursor-pointer transition">
              Điều khoản sử dụng
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition">
              Chính sách bảo mật
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition">
              Chính sách hỗ trợ
            </li>
          </ul>
        </div>

        {/* CỘT 3 - LIÊN HỆ */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Liên hệ</h3>

          <p className="text-sm text-white/90">
            📧 Gmail: dubao1005@gmail.com
          </p>

          <p className="text-sm text-white/90 mt-2">
            📞 0325 176 093
          </p>

          <p className="text-sm text-white/90 mt-2">
            Bạn cần hỗ trợ? Hãy liên hệ với chúng tôi bất cứ lúc nào!
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-4 text-xl">
            <a
              href="https://www.facebook.com/dubao2k4"
              target="_blank"
                rel="noopener noreferrer"
              className="hover:text-yellow-300 transition transform hover:scale-110"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/sss_tdb5?fbclid=IwY2xjawQRTLNleHRuA2FlbQIxMABicmlkETFzejlLWkNPZnlwbWNMUjhFc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrGMx69SglvDbQpbBFWZDr1Trnv5Dbv_2iwYMrI8uQLDfAXz25OoYcEqo1-N_aem_lMs9J5AAldqtZshgXhqLGQ"
              target="_blank"
                rel="noopener noreferrer"
              className="hover:text-yellow-300 transition transform hover:scale-110"
            >
              <FaInstagram />
            </a>
            <a
                href="https://www.tiktok.com/@trandubao5"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition transform hover:scale-110"
            >
              <FaTiktok />
            </a>
          </div>
        </div>
      </div>

      {/* DÒNG BẢN QUYỀN */}
      <div className="border-t border-white/20 text-center py-4 text-sm text-white/80">
        © 2026 Hệ thống quản lý - Trần Dũ Bảo đẹp trai siêu cấp vũ trụ 🚀
      </div>
    </footer>
  );
};

export default Footer;