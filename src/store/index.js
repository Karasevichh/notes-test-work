import { configureStore } from "@reduxjs/toolkit";
import notes from "../components/notesPage/notesSlice";

const store = configureStore({
    reducer: { notes },
    devTools: process.env.NODE_ENV !== 'production',
});

export default store;