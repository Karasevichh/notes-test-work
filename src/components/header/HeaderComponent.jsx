import './headerComponent.scss'
import logo from '../../assets/logo.svg'

const HeaderComponent = () => {
  return (
    <nav className="header-container">
        <img src={logo} alt="Logo" />
        <h1>Notes</h1>
    </nav>
  )
}   

export default HeaderComponent;