import HeaderComponent from "../header/HeaderComponent"
import NotesPage from "../notesPage/NotesPage"
import './app.scss'

const App = () => {
  return (
    <div className="app">
        <HeaderComponent />
        <NotesPage />
    </div>
  )
}

export default App