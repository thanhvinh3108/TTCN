import EmployerPostJob from "./EmployerPostJob";
import EmployerGetMyJob from "./EmployerGetMyJob";
import { useState } from "react";

export default function EmployerMyJobPage() {
    const [activeTab, setActiveTab] = useState("myJobs");
    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="border-b border-gray-200">
                <nav className="flex overflow-x-auto">
                    {["myJobs", "postJob"].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            {tab === "myJobs" ? "Các job đã tạo" : "Thêm job mới"}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="mb-2">
                {activeTab==="myJobs" && <EmployerGetMyJob></EmployerGetMyJob>}
                {activeTab === "postJob" && <EmployerPostJob></EmployerPostJob>}
            </div>

        </div>
    );
}