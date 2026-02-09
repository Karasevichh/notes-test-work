import {useState, useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from 'uuid';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { addNote } from "../notesPage/notesSlice";
import { useHttp } from "../../hooks/http.hook";
import "../../styles/formsStyles.scss";

const AddNotesForm = ({ onClose }) => {
    const dispatch = useDispatch();
    const [newNote, setNewNote] = useState("");
    const { request } = useHttp();

    const editor = useEditor({
        extensions: [StarterKit],
        content: '',
    });

    const sanitizeHtml = (html) => {
        if (html.startsWith('<p>') && html.endsWith('</p>') && (html.match(/<p>/g) || []).length === 1) {
            return html.slice(3, -4);
        }
        return html;
    };

    const onSubmitHandler = (e) => {
        e.preventDefault();
        
        if (!editor) {
            console.error('Editor not initialized');
            return;
        }

        let content = editor.getHTML();
        content = sanitizeHtml(content); // Очищаем HTML

        const newNoteCreate = {
            id: uuidv4(),
            title: newNote,
            content: content
        };

        request("http://localhost:3000/data", "POST", JSON.stringify(newNoteCreate))
            .then(() => {
                dispatch(addNote(newNoteCreate));
                setNewNote("");
                editor.commands.clearContent();
                onClose();
            })
            .catch(err => console.log(err));
    };

    if (!editor) {
        return <div>Загрузка редактора...</div>;
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="add-form-container" onClick={(e) => e.stopPropagation()}>
                <form onSubmit={onSubmitHandler}>
                    <h2>Добавление заметки</h2>
                    <div className="add-nts">
                        <label>Название заметки</label>
                        <input  type="text"
                                placeholder="Введите название"
                                value={newNote}
                                onChange={(e) => setNewNote(e.target.value)}
                                required
                        />
                    </div>
                    <div className="add-nts">
                        <label>Текст заметки</label>
                        <div className="editor-wrapper">
                            <div className="toolbar">
                                <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? 'active' : ''}>Ж</button>
                                <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive('italic') ? 'active' : ''}>К</button>
                                <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} className={editor.isActive('strike') ? 'active' : ''}>З</button>
                            </div>
                            <EditorContent editor={editor} className="editor" />
                        </div>
                    </div>

                    <div className="btn-form">
                        <button type="submit" className="btn btn-primary">Создать</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddNotesForm;