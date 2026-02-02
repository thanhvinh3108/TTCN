import useGetJobs from "@/hooks/job/useGetJobs";
import Error from "@/utils/Error";
import Loading from "@/utils/Loading";
import React, { useState } from "react";
import Home_Jobs from "@/components/home/Home_Jobs";
import { Search, MapPin, Filter } from "lucide-react"; // Import Icon

export default function HomePage() {
  const [queryParams, setQueryParams] = useState({
    Page: 1,
    PageSize: 8,
    SearchTerm: "",
    JobType: "",
    Location: "",
    Industry: "",
    ExperienceLevel: "",
    SalaryMin: 0,
    Status: "",
    SortBy: "CreatedAt",
    SortOrder: "DESC",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");

  const { data: jobs, isError: jobsError, isLoading: jobsLoading } = useGetJobs(queryParams);
  const payload = jobs?.data;
  console.log(payload)

  const handlePageChange = (newPage) => {
    setQueryParams((prev) => ({
      ...prev,
      Page: newPage,
    }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearch = () => {
    setQueryParams((prev) => ({
      ...prev,
      Page: 1,
      SearchTerm: searchTerm,
      Location: location,
    }));
  };
  
  // Hàm xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
  }

  if (jobsLoading) return <Loading />;
  if (jobsError) {
    console.error("Error fetching jobs", jobsError);
    return <Error />;
  }

  return (
    <main className="bg-gray-50 min-h-screen font-sans">
      
      {/* === HERO SECTION === */}
      <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-36 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 overflow-hidden">
        
        {/* Decorative Background Circles */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10">
            <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
            <div className="absolute top-0 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/30 text-blue-100 text-sm font-semibold border border-blue-400/30 mb-6 backdrop-blur-sm">
            🚀 Khởi đầu sự nghiệp ngay hôm nay
          </span>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            Tìm Kiếm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">Công Việc Mơ Ước</span> <br className="hidden md:block"/> Của Bạn
          </h2>
          
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
            Kết nối với hàng ngàn nhà tuyển dụng uy tín và khám phá cơ hội phát triển bản thân tại Fita Job.
          </p>

          {/* SEARCH BAR CONTAINER */}
          <div className="bg-white p-2 rounded-2xl shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2 border border-blue-100/20 backdrop-blur-xl">
            
            {/* Input Search */}
            <div className="flex items-center flex-1 w-full bg-gray-50 rounded-xl px-4 py-3 hover:bg-white border border-transparent hover:border-gray-200 transition-colors">
              <Search className="text-gray-400 w-5 h-5 mr-3" />
              <input
                type="text"
                placeholder="Vị trí, từ khóa, công ty..."
                className="bg-transparent outline-none text-gray-700 placeholder-gray-400 w-full font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            <div className="hidden md:block w-px h-10 bg-gray-200 mx-1"></div>

            {/* Input Location */}
            <div className="flex items-center w-full md:w-1/3 bg-gray-50 rounded-xl px-4 py-3 hover:bg-white border border-transparent hover:border-gray-200 transition-colors relative group">
              <MapPin className="text-gray-400 w-5 h-5 mr-3 group-hover:text-red-400 transition-colors" />
              <select
                className="bg-transparent outline-none text-gray-700 w-full appearance-none cursor-pointer font-medium"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">Toàn quốc</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="Hồ Chí Minh">TP.HCM</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
              </select>
              {/* Custom Arrow for Select */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="w-full md:w-auto bg-linear-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all active:scale-95 whitespace-nowrap"
            >
              Tìm Kiếm
            </button>
          </div>

          {/* Popular Tags (Optional) */}
          <div className="mt-8 text-blue-200 text-sm">
            <span className="opacity-70 mr-2">Phổ biến:</span>
            {["Java", "ReactJS", "Tester", "Marketing", "HR"].map((tag) => (
                <button 
                    key={tag}
                    onClick={() => {
                        setSearchTerm(tag);
                        setQueryParams(prev => ({ ...prev, SearchTerm: tag, Page: 1 }));
                    }}
                    className="inline-block px-3 py-1 mr-2 mb-2 rounded-full border border-blue-400/30 hover:bg-white/10 transition cursor-pointer"
                >
                    {tag}
                </button>
            ))}
          </div>
        </div>

        {/* Bottom Curve (Shape Divider) */}
        <div className="absolute bottom-0 left-0 right-0">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-auto block align-middle">
                <path fill="#f9fafb" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
        </div>
      </section>

      {/* === BODY SECTION === */}
      <section className="bg-gray-50 min-h-[500px]">
        {jobs && (
            <Home_Jobs
                jobs={payload?.data || []}
                totalRecords={payload?.totalRecords}
                totalPages={payload?.totalPages}
                queryParams={queryParams}
                onPageChange={handlePageChange}
            />
        )}
      </section>
    </main>
  );
}