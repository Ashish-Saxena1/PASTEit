import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
    pastes: localStorage.getItem("pastes")
        ? JSON.parse(localStorage.getItem("pastes"))
        : []
}

export const PasteSlice = createSlice({
    name: 'Paste',
    initialState,
    reducers: {
        createPaste: (state, action) => {
            const paste = action.payload;
            state.pastes.push(paste);
            localStorage.setItem("pastes", JSON.stringify(state.pastes));
            toast.success("paste created successfully");
        },

        updatePaste: (state, action) => {
            const paste = action.payload;
            const index = state.pastes.findIndex((item) => item._id === paste._id);
            if (index >= 0) {
                state.pastes[index] = paste;
                localStorage.setItem("pastes", JSON.stringify(state.pastes))
                toast.success("paste updated successfully");
            }
        },
        resetAllPaste: (state, action) => {
            state.pastes=[];
            localStorage.removeItem("pastes");

        },
        deletePaste: (state, action) => {
            const pasteID=action.payload;
            const index=state.pastes.findIndex((item)=>item._id===pasteID);

            if(index>=0){
                state.pastes.splice(index,1);
                localStorage.setItem("pastes",JSON.stringify(state.pastes));
                toast.success("paste deleted successfully");
            }

        }
    },
})


export const { createPaste, updatePaste, resetAllPaste, deletePaste } = PasteSlice.actions

export default PasteSlice.reducer