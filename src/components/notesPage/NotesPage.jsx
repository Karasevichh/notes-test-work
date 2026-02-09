import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotes, deleteNote } from "./notesSlice";
import { useHttp } from "../../hooks/http.hook";
import AddNotesForm from "../addNotesForm/AddNotesForm";
import EditNotesForm from "../editNotesForm/EditNotesForm";
import "./notesPage.scss";
import addbtn from "../../assets/add.svg";
import pencil from "../../assets/pencil.svg";
import garbage from "../../assets/garbage.svg";

const NotesPage = () => {
    const dispatch = useDispatch();
    const notes = useSelector((state) => state.notes);
    const { request } = useHttp();
    const [isAddFormOpen, setIsAddFormOpen] = useState(false);
    const [isEditFormOpen, setIsEditFormOpen] = useState(false);
    const [selectedNoteId, setSelectedNoteId] = useState(null);

    useEffect(() => {
        dispatch(fetchNotes());
    }, []);

    const notesList = (arr) => {
        return arr.map((note) => (
            <div key={note.id} className="notes-element">
                <div className="brdr-h">
                    <button className="edit-btn" onClick={() => {
                        openEditForm(note.id);
                    }}>
                        <img src={pencil} alt="edit button" width="20" height="20"/>
                    </button>
                    <h3>{note.title}</h3>
                    <button className="delete-btn" onClick={() => onDeleteHandler(note.id)}>
                        <img src={garbage} alt="delete button" width="20" height="20"/>
                    </button>
                </div>
                <p dangerouslySetInnerHTML={{ __html: note.content }} />
            </div>
        ));
    };

    const onDeleteHandler = (id) => {
        request(`http://localhost:3000/data/${id}`, "DELETE").then(() => {
                dispatch(deleteNote(id));
            }).catch(err => console.log(err));
    };

    const openEditForm = (noteId) => {
        setSelectedNoteId(noteId);
        setIsEditFormOpen(true);
    };

    const onAddForm = () => { 
        setIsAddFormOpen(true);
    };

    const closeForm = () => {
        setIsAddFormOpen(false);
        setIsEditFormOpen(false);
    };

    const notesElements = notesList(notes.data);

    return (
        <div className="notes-container">
            {notesElements}
            <div className="notes-btn">
                <button onClick={onAddForm}>
                    <img src={addbtn} alt="add button" />
                    <p>Добавить заметку</p>
                </button>
            </div>
            {isAddFormOpen && <AddNotesForm onClose={closeForm} />}
            {isEditFormOpen && <EditNotesForm noteId={selectedNoteId} onClose={closeForm} />}
        </div>
    );
}

export default NotesPage;