import {Link} from 'react-router-dom'

export const Header = () => {
    return (
        <header>
            <nav>
                <div className='nav-container'>
                    <Link to="/" className='nav-logo'>
                    MyApp
                    </Link>
                    <ul className='nav-menu'>
                        <li>
                            <Link to="/" className='nav-link'>
                            Главная
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className='nav-link'>
                            О нас
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className='nav-link'>
                            Контакты
                            </Link>
                        </li>
                        <li>
                            <Link to="/auth" className='nav-link'>
                            Войти
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}