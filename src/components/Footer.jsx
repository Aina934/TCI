
const currentYear = new Date().getFullYear()

export const Footer = () => {
    return (
        <footer>
            <div className='footer-content'>
                <p>&copy; {currentYear}
                    Все права защищены.
                </p>
            </div>
        </footer>
    )
}