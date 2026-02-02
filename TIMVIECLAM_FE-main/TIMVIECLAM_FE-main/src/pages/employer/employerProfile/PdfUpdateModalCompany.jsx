import { useState, useRef } from "react"
import { Upload, FileText, X } from "lucide-react"
import { employPdfHooks } from "../../../hooks/employ/employProfile/employPdfHooks"

export default function PdfUpdateModalCompany({ open, onClose }) {
    const [file, setFile] = useState(null)
    const [isDragging, setIsDragging] = useState(false)
    const [error, setError] = useState(null)
    const inputRef = useRef(null)

    const handleFileChange = (selectedFile) => {
        setError(null)
        if (selectedFile) {
            if (selectedFile.type !== "application/pdf") {
                setError("Vui lòng chọn file PDF")
                return
            }
            setFile(selectedFile)
        }
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragging(false)
        const droppedFile = e.dataTransfer.files[0]
        handleFileChange(droppedFile)
    }

    const handleSubmit = async () => {
        if (!file) {
            setError("Vui lòng chọn file PDF")
            return
        }
        await employPdfHooks(file);
        handleClose()
    }

    const handleClose = () => {
        setFile(null)
        setError(null)
        onClose()
    }

    const removeFile = () => {
        setFile(null)
        setError(null)
        if (inputRef.current) inputRef.current.value = ""
    }

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + " B"
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
        return (bytes / (1024 * 1024)).toFixed(1) + " MB"
    }

    if (!open) return null

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-transparent z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg sm:max-w-md w-full">

                {/* Header */}
                <div className="mb-4">
                    <h2 className="text-xl font-semibold">Cập nhật file PDF</h2>
                </div>

                <div className="space-y-4">

                    {/* Drop zone */}
                    <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => inputRef.current?.click()}
                        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
                            ${isDragging
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-300 hover:border-blue-400 hover:bg-gray-100"
                            }
                        `}
                    >
                        <input
                            ref={inputRef}
                            type="file"
                            accept="application/pdf"
                            onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                            className="hidden"
                        />

                        <Upload className="mx-auto h-10 w-10 text-gray-500 mb-3" />
                        <p className="text-sm font-medium">Kéo thả file PDF vào đây</p>
                        <p className="text-xs text-gray-500 mt-1">hoặc click để chọn file</p>
                    </div>

                    {/* Error message */}
                    {error && <p className="text-sm text-red-500">{error}</p>}

                    {/* File preview */}
                    {file && (
                        <div className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg">
                            <div className="p-2 bg-blue-100 rounded">
                                <FileText className="h-5 w-5 text-blue-600" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{file.name}</p>
                                <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                            </div>

                            <button
                                className="h-8 w-8 flex items-center justify-center rounded hover:bg-gray-200"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    removeFile()
                                }}
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-2 mt-5">
                    <button
                        className="px-4 py-2 border rounded hover:bg-gray-100"
                        onClick={handleClose}
                    >
                        Hủy
                    </button>

                    <button
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        onClick={handleSubmit}
                        disabled={!file}
                    >
                        Cập nhật
                    </button>
                </div>

            </div>
        </div>
    )
}
