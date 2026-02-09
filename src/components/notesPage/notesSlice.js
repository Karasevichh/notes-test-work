import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { useHttp } from "../../hooks/http.hook";

const initialState = {
    data: [],
    notesLoadingStatus: 'idle'
}

export const fetchNotes = createAsyncThunk(
    'notes/fetchNotes',
    async () => {
        const { request } = useHttp();
        return await request("http://localhost:3000/data");
    }
);

const notesSlice = createSlice({
    name: "notes",
    initialState,
    reducers: {
        addNote: (state, action) => {
            state.data.push(action.payload);
        },
        updateNote: (state, action) => {
            const index = state.data.findIndex(note => note.id === action.payload.id);
            if (index !== -1) {
                state.data[index] = action.payload;
            }
        },
        deleteNote: (state, action) => {
            state.data = state.data.filter(note => note.id !== action.payload);
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchNotes.pending, state => {state.notesLoadingStatus = 'loading'})
            .addCase(fetchNotes.fulfilled, (state, action) => {
                state.notesLoadingStatus = 'idle';
                state.data = action.payload;
            })
            .addCase(fetchNotes.rejected, state => {state.notesLoadingStatus = 'error';})
        }
});

const { actions, reducer } = notesSlice;

export default reducer

export const { addNote, deleteNote, updateNote } = actions;