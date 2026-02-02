import { useState, useRef, useEffect } from "react";
import { candidateSkillHooks } from "../../../../hooks/candidate/candidateProfile/candidateSkill/candidateListSkillHooks"

export default function CandidateUpdateListSkillModal({ isOpen, onClose,  initialList }) {
    const [list, setList] = useState(initialList || []);
    const [input, setInput] = useState("");
    const textareaRef = useRef(null);

    const addItem = () => {
        if (input.trim() === "") return;
        setList([...list, input.trim()]);
        setInput("");
    };

    const removeItem = (index) => {
        setList(list.filter((_, i) => i !== index));
    };

    const handleSave = async () => {
        await candidateSkillHooks(list);
        onClose();
    };

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto"; // reset height
            const maxHeight = 3 * 24; // 3 dòng, mỗi dòng ~24px
            textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, maxHeight) + "px";
        }
    }, [input]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white p-6 rounded-2xl shadow-xl w-96 max-w-full">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Cập nhật danh sách</h2>

                <div className="flex flex-col mb-4">
                    <textarea
                        ref={textareaRef}
                        className="border border-gray-300 rounded-md p-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 mb-2 transition-all duration-150"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Thêm skill..."
                        rows={1}
                        style={{ overflow: "hidden" }}
                    />
                    <button
                        className="self-end px-4 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                        onClick={addItem}
                    >
                        Thêm
                    </button>
                </div>

                <ul
                    className="mb-4 max-h-44 overflow-y-auto space-y-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                >
                    {list.map((item, index) => (
                        <li
                            key={index}
                            className="flex justify-between items-start bg-gray-100 p-2 rounded-md break-words"
                        >
                            <span className="text-gray-700 break-words" style={{ wordBreak: "break-word" }}>
                                {item}
                            </span>
                            <button
                                className="text-red-500 hover:text-red-700 font-bold ml-2 flex-shrink-0"
                                onClick={() => removeItem(index)}
                            >
                                ×
                            </button>
                        </li>
                    ))}
                </ul>


                <div className="flex justify-end space-x-3">
                    <button
                        className="px-4 py-1 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                        onClick={onClose}
                    >
                        Hủy
                    </button>
                    <button
                        className="px-4 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                        onClick={handleSave}
                    >
                        Lưu
                    </button>
                </div>
            </div>
        </div>
    );
}
