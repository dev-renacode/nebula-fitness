
const Navbar = () => {
  return (
    <header className="fixed top-4 inset-x-0 mx-50 z-50 flex justify-between items-center px-20 py-5 bg-background/10 backdrop-blur-sm border-b border-white/5 rounded-xl">
        <div className="flex items-center gap-23">
            <div>
                <img className="w-45 h-auto object-contain" src="/logo.png" alt="Nebula Fitness Logo" />
            </div>
            <nav>
                <ul className="text-white flex gap-6 items-center">
                    <li className="hover:text-primary transition-colors duration-300 font-light">
                        <a href="#">Inicio</a>
                    </li>
                    <li className="hover:text-primary transition-colors duration-300 font-light">
                        <a href="#">Detalles</a>
                    </li>
                    <li className="hover:text-primary transition-colors duration-300 font-light">
                        <a href="#">Nosotros</a>
                    </li>
                    <li className="hover:text-primary transition-colors duration-300 font-light">
                        <a href="#">Encuentranos</a>
                    </li>
                </ul>
            </nav>
        </div>

        {/* Right side: Buttons */}
        <div className="flex items-center gap-5">
            <button className="text-white px-6 py-2 rounded-full cursor-pointer hover:text-primary transition-colors duration-300">
                Inicia Sesión
            </button>
            <button className="text-white bg-primary px-6 py-2 rounded-full cursor-pointer hover:bg-transparent hover:text-primary border border-transparent hover:border-primary transition-all duration-300">
                Registrate
            </button>
        </div>
    </header>
  )
}

export default Navbar