import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { createPaste, updatePaste } from '../redux/PasteSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy } from '@fortawesome/free-solid-svg-icons'
import toast from 'react-hot-toast'

const Home = () => {
    const [title, setTitle] = useState('')
    const [value, setValue] = useState('')
    const [searchParams, setSearchParams] = useSearchParams('')
    const pasteID = searchParams.get('pasteID')
    const dispatch = useDispatch()
    const AllPaste = useSelector((state) => state.paste.pastes)

    useEffect(() => {
        if (pasteID) {
            const existingPaste = AllPaste.find((p) => p._id === pasteID)
            if (existingPaste) {
                setTitle(existingPaste.title)
                setValue(existingPaste.content)
            }
        }
    }, [pasteID])

    function AddToPaste() {
        const paste = {
            title: title,
            content: value,
            _id: pasteID || Date.now().toString(12),
            createdAT: new Date().toISOString(),
        }

        if (pasteID) dispatch(updatePaste(paste))
        else dispatch(createPaste(paste))

        setTitle('')
        setValue('')
        setSearchParams({})
    }

    function handleCopy() {
        navigator.clipboard.writeText(value)
        toast.success('Copied to clipboard!')
    }

    return (
        <div className="flex flex-col items-center min-h-[93.5vh] bg-linear-to-br from-gray-100 to-gray-300 text-gray-900 py-10 px-4">

            {/* title + button */}
            <div className="flex flex-row gap-4 w-full max-w-4xl mb-6">
                <input
                    type="text"
                    placeholder="Enter title here"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="flex-1 bg-white rounded-md p-3 text-gray-700 border border-gray-300 shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
                />
                <button
                    onClick={AddToPaste}
                    className="bg-green-600 text-white font-semibold rounded-md px-6 py-3 hover:bg-green-500 transition-all duration-200 shadow-md"
                >
                    {pasteID ? 'Update Paste' : 'Create Paste'}
                </button>
            </div>

            {/* textarea box */}
            <div className="w-full max-w-4xl">
                <div className="flex justify-end items-center bg-white/70 backdrop-blur-sm border border-gray-300 border-b-0 rounded-t-xl px-4 py-2">
                    <FontAwesomeIcon
                        icon={faCopy}
                        onClick={handleCopy}
                        className="text-gray-600 text-xl hover:text-green-500 cursor-pointer transition-all"
                    />
                </div>

                <textarea
                    className="w-full bg-white/70 backdrop-blur-sm rounded-b-xl border border-gray-300 min-h-[450px] p-4 text-gray-800  outline-none shadow-sm"
                    placeholder="Start writing your paste..."
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                />
            </div>
        </div>
    )
}

export default Home
