import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy } from '@fortawesome/free-solid-svg-icons'
import toast from 'react-hot-toast'
const ViewPaste = () => {
    const {id}=useParams();
    const AllPaste=useSelector((state)=>state.paste.pastes);
    const paste=AllPaste.filter((p)=>p._id===id)[0];

    function handleCopy() {
        navigator.clipboard.writeText(value)
        toast.success('Copied to clipboard!')
    }
    // console.log(paste[0]);
    return (
        
        <div className="flex flex-col items-center min-h-[93.5vh] bg-linear-to-br from-gray-100 to-gray-300 text-gray-900 py-10 px-4">

            {/* title + button */}
            <div className="flex flex-row gap-4 w-full max-w-4xl mb-6">
                <input
                    type="text"
                    placeholder="Enter title here"
                    value={paste.title}
                    disabled
                    onChange={(e) => setTitle(e.target.value)}
                    className="flex-1 bg-white rounded-md p-3 text-gray-700 border border-gray-300 shadow-sm focus:ring-2 focus:ring-amber-500 outline-none"
                />
                
            </div>

            {/* textarea box */}
            <div className="w-full max-w-4xl">
                <div className="flex justify-end items-center bg-white/70 backdrop-blur-sm border border-gray-300 border-b-0 rounded-t-xl px-4 py-2">
                    <FontAwesomeIcon
                        icon={faCopy}
                        onClick={handleCopy}
                        className="text-gray-600 text-xl hover:text-amber-600 cursor-pointer transition-all"
                    />
                </div>

                <textarea
                    className="w-full bg-white/70 backdrop-blur-sm rounded-b-xl border border-gray-300 min-h-[450px] p-4 text-gray-800  outline-none shadow-sm"
                    placeholder="Start writing your paste..."
                    value={paste.content}
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                    disabled
                />
            </div>
        </div>
    )
}

export default ViewPaste
