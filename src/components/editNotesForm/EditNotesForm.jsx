import {useState, useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useHttp } from "../../hooks/http.hook";
import { updateNote } from "../notesPage/notesSlice";
import '../../styles/formsStyles.scss';

const EditNotesForm = ({ noteId, onClose }) => { 
    const dispatch = useDispatch();
    const notes = useSelector((state) => state.notes);
    const { request } = useHttp();
    const [editedNote, setEditedNote] = useState("");

    const editor = useEditor({
        extensions: [StarterKit],
        content: '',
    });

    useEffect(() => {
        const note = notes.data.find(n => n.id === noteId);
        if (note && editor) {
            setEditedNote(note.title);
            editor.commands.setContent(note.content || '');
        }
    }, [noteId, notes.data]);

    const sanitizeHtml = (html) => {
        // Убирает обёртывающие теги если контент один параграф
        if (html.startsWith('<p>') && html.endsWith('</p>') && (html.match(/<p>/g) || []).length === 1) {
            return html.slice(3, -4); // Убирает первый и последний <p></p>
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

        const updatedNote = {
            id: noteId,
            title: editedNote,
            content: content
        };

        request(`http://localhost:3000/data/${noteId}`, "PUT", JSON.stringify(updatedNote))
            .then(() => {
                dispatch(updateNote(updatedNote));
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
                    <h2>Редактирование заметки</h2>
                    <div className="add-nts">
                        <label>Название заметки</label>
                        <input  type="text"
                                placeholder="Введите название"
                                value={editedNote}
                                onChange={(e) => setEditedNote(e.target.value)}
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
                        <button type="submit" className="btn btn-primary">Сохранить</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditNotesForm;