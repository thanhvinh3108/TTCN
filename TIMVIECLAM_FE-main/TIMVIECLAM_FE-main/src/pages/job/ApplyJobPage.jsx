import useApplyJob from "@/hooks/job/useApplyJob";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ApplyJobPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const jobId = state?.jobId;

  const [coverLetter, setCoverLetter] = useState("");
  const [cvFile, setCvFile] = useState(null);

  const applyMutation = useApplyJob();

  const handleSubmit = (e) => {
    e.preventDefault();

    applyMutation.mutate(
      { jobId, coverLetter, cvFile },
      {
        onSuccess: () => {
          setTimeout(() => {
            navigate("/candidate/applications-jobs");
          }, 3000);
        },
      }
    );

  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white shadow-xl rounded-2xl border border-gray-100">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Nộp hồ sơ ứng tuyển
      </h2>

      <p className="text-center text-gray-600 mb-8">
        Bạn đang ứng tuyển cho <span className="font-semibold text-blue-600">Job ID: {jobId}</span>
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Cover Letter */}
        <div>
          <label className="block font-medium text-gray-700 mb-2">
            Thư giới thiệu (Cover Letter)
          </label>
          <textarea
            rows={5}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Hãy giới thiệu về bản thân, kinh nghiệm và lý do bạn phù hợp..."
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
          />
        </div>

        {/* Upload CV */}
        <div>
          <label className="block font-medium text-gray-700 mb-2">
            Tải lên CV (PDF, DOC, DOCX)
          </label>

          <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-blue-500 transition cursor-pointer">
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setCvFile(e.target.files[0])}
              className="hidden"
              id="cvUpload"
              required
            />
            <label htmlFor="cvUpload" className="cursor-pointer text-gray-600">
              {cvFile ? (
                <span className="font-medium text-green-600">
                  📄 {cvFile.name}
                </span>
              ) : (
                <span className="text-gray-500">Nhấn để chọn CV của bạn</span>
              )}
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={applyMutation.isPending}
          className="w-full py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {applyMutation.isPending ? "Đang gửi hồ sơ..." : "Nộp hồ sơ ngay"}
        </button>

        {/* Status Messages */}
        {applyMutation.isSuccess && (
          <p className="text-green-600 text-center font-medium mt-3">
            🎉 Nộp hồ sơ thành công!
          </p>
        )}

        {applyMutation.isError && (
          <p className="text-red-600 text-center font-medium mt-3">
            ❌ Có lỗi xảy ra, vui lòng thử lại.
          </p>
        )}
      </form>
    </div>
  );
}
