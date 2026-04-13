import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'
import { PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react'

interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
    return (
        <div className='border flex flex-col rounded-2xl bg-slate-200 overflow-hidden justify-between shadow-md'>
            
            <header className='py-2 px-6 bg-indigo-800 text-white font-bold text-lg'>
                Categoria
            </header>
            
            <p className='p-8 text-3xl bg-white h-full text-center flex items-center justify-center'>
                {categoria.nome}
            </p>

            <div className="flex">
                <Link to={`/editarcategoria/${categoria.id}`}
                    className='w-full flex items-center justify-center py-2 text-white bg-indigo-400 hover:bg-indigo-600 transition-colors'
                    title='Editar Categoria'
                >
                    <PencilSimpleIcon size={24} weight='bold' />
                </Link>

                <Link to={`/deletarcategoria/${categoria.id}`}
                    className='w-full flex items-center justify-center py-2 text-white bg-red-400 hover:bg-red-600 transition-colors'
                    title='Deletar Categoria'
                >
                    <TrashIcon size={24} weight='bold' />
                </Link>
            </div>

        </div>
    )
}

export default CardCategoria