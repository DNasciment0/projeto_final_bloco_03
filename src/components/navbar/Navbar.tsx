import { Link } from "react-router-dom";
import { FirstAidIcon, MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from "@phosphor-icons/react";

function Navbar() {
    return (
        <header className="w-full bg-indigo-900 text-white shadow-md py-4">
            
            <nav className="container mx-auto flex flex-col md:flex-row justify-between items-center px-6 gap-4 text-lg">

                <Link to="/home" className="flex items-center gap-2 text-2xl font-bold hover:text-gray-200 transition-colors">
                        <FirstAidIcon size={100} color="#e90606" weight="fill" />
                    <span className="uppercase tracking-wide">Farmácia Pague Menos</span>
                </Link>

                <div className="flex w-full md:w-1/3 bg-white rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-blue-400">
                    <input
                        type="text"
                        placeholder="Pesquise por produtos..."
                        className="w-full px-4 py-2 text-black outline-none" 
                    />
                    <button className="bg-gray-100 hover:bg-gray-200 px-4 flex items-center justify-center transition-colors">
                        <MagnifyingGlassIcon size={24} weight="bold" color="#3b82f6" />
                    </button>
                </div>

                <div className="flex items-center gap-6 mt-2 md:mt-0 font-medium">
                    <Link to="/categorias" className="hover:text-blue-300 transition-colors">
                        Categorias
                    </Link>
                    <Link to="/cadastrarcategoria" className="hover:text-blue-300 transition-colors">
                        Cadastrar Categoria
                    </Link>
                    
                    <div className="flex gap-4 border-l border-indigo-700 pl-4 ml-2">
                        <button className="hover:text-blue-300 transition-transform hover:scale-110">
                            <UserIcon size={32} />
                        </button>
                        <button className="hover:text-blue-300 transition-transform hover:scale-110">
                            <ShoppingCartIcon size={32} />
                        </button>
                    </div>
                </div>

            </nav>
        </header>
    );
}

export default Navbar;