import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deletePaste } from "../redux/PasteSlice";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faTrash, faCopy, faShare, faEye } from "@fortawesome/free-solid-svg-icons";

const Paste = () => {
    const pastes = useSelector((state) => state.paste.pastes);
    const [searchTerm, setSearchTerm] = useState("");
    const dispatch = useDispatch();

    const filteredData = pastes.filter((paste) =>
        paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    function handelDelete(pasteID) {
        dispatch(deletePaste(pasteID));
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        const options = { day: "2-digit", month: "short", year: "numeric" };
        return date.toLocaleDateString("en-GB", options);
    }

    return (
        <div className="flex flex-col items-center min-h-[93.5vh] bg-linear-to-br from-gray-100 to-gray-300 text-gray-900 py-10 px-3 sm:px-4">


            {/* Outer Card Box */}
            <div className="w-full max-w-4xl bg-white/90 backdrop-blur-md border border-gray-300 rounded-xl shadow-lg p-6 sm:p-8">
                {/* Heading */}
                <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6 border-b-2 border-gray-300 pb-2 text-center sm:text-left">
                    All Pastes
                </h1>

                {/* Search Bar */}
                <input
                    className="p-3 rounded-lg border border-gray-300 shadow-sm outline-none focus:ring-2 focus:ring-gray-400 mb-6 w-full placeholder-gray-500 text-gray-700 text-sm sm:text-base"
                    type="search"
                    placeholder=" Search your paste..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                {/* Paste List */}
                <div className="flex flex-col gap-6">
                    {filteredData.length > 0 ? (
                        filteredData.map((paste) => (
                            <div
                                key={paste?._id}
                                className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 sm:p-5 transition-all hover:shadow-md"
                            >
                                {/* Header Row */}
                                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-3 mb-3">
                                    <h2 className="text-base sm:text-lg font-semibold text-gray-800 wrap-break-word">
                                        {paste.title || "Untitled Paste"}
                                    </h2>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap justify-start sm:justify-end gap-2">
                                        <NavLink to={`/?pasteID=${paste?._id}`}>
                                            <button className="p-2 rounded-md border border-gray-300 hover:bg-gray-100 transition">
                                                <FontAwesomeIcon icon={faPen} className="text-gray-500" />
                                            </button>
                                        </NavLink>

                                        <button
                                            className="p-2 rounded-md border border-gray-300 hover:bg-gray-100 transition"
                                            onClick={() => handelDelete(paste?._id)}
                                        >
                                            <FontAwesomeIcon icon={faTrash} className="text-gray-500" />
                                        </button>

                                        <button
                                            className="p-2 rounded-md border border-gray-300 hover:bg-gray-100 transition"
                                            onClick={() => {
                                                navigator.clipboard.writeText(paste?.content);
                                                toast.success("Copied to clipboard!");
                                            }}
                                        >
                                            <FontAwesomeIcon icon={faCopy} className="text-gray-500" />
                                        </button>



                                        <NavLink to={`/pastes/${paste?._id}`}>
                                            <button className="p-2 rounded-md border border-gray-300 hover:bg-gray-100 transition">
                                                <FontAwesomeIcon icon={faEye} className="text-gray-500" />
                                            </button>
                                        </NavLink>
                                    </div>
                                </div>

                                {/* Paste Content */}
                                <p className="text-gray-700 text-sm bg-gray-50 p-3 rounded-md max-h-[120px] overflow-y-auto whitespace-pre-wrap border border-gray-200">
                                    {paste.content || "No content..."}
                                </p>

                                {/* Date */}
                                <p className="text-gray-500 text-xs text-right mt-2 italic">
                                    {formatDate(paste.createdAT)}
                                </p>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 italic text-center mt-10">
                            No pastes found
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Paste;
