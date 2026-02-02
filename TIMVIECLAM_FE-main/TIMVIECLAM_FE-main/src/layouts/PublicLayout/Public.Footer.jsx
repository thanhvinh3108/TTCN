import { testApi } from "@/lib/base/testApi"

export default function PublicFooter() {


  const handleClick = async () => {
    await testApi();
  }


  return (
    <footer className="bg-gray-900 text-gray-300">

      <div className="h-8 w-16 bg-amber-500 mx-auto rounded-2xl hidden">
        <button className='text-white' onClick={handleClick}>nut thu</button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Info */}
          <div>
            <h4 className="text-2xl font-bold text-white mb-4">Fita Job</h4>
            <p className="text-sm mb-4">
              Nền tảng tìm kiếm việc làm uy tín, nơi kết nối các nhà tuyển dụng hàng đầu với ứng viên tiềm năng.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="hover:text-blue-400"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" className="hover:text-blue-300"><i className="fab fa-twitter"></i></a>
            </div>
          </div>

          {/* Về Fita Job */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Về Fita Job</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Giới thiệu</a></li>
              <li><a href="#" className="hover:text-white">Liên hệ</a></li>
              <li><a href="#" className="hover:text-white">Tuyển dụng</a></li>
              <li><a href="#" className="hover:text-white">Chính sách bảo mật</a></li>
            </ul>
          </div>

          {/* Ứng viên */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Ứng viên</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Tìm việc làm</a></li>
              <li><a href="#" className="hover:text-white">Tạo hồ sơ</a></li>
              <li><a href="#" className="hover:text-white">Mẹo phỏng vấn</a></li>
              <li><a href="#" className="hover:text-white">Câu hỏi thường gặp</a></li>
            </ul>
          </div>

          {/* Nhà tuyển dụng */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Nhà tuyển dụng</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Đăng tin tuyển dụng</a></li>
              <li><a href="#" className="hover:text-white">Quản lý hồ sơ</a></li>
              <li><a href="#" className="hover:text-white">Bảng giá dịch vụ</a></li>
              <li><a href="#" className="hover:text-white">Hỗ trợ</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
          <p>&copy; 2025 Fita Job. Bảo lưu mọi quyền.</p>
        </div>
      </div>
    </footer>
  )
}
