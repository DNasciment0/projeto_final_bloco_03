import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { buscar, deletar } from "../../../services/Service";
import { XIcon, CheckIcon } from "@phosphor-icons/react";

function DeletarCategoria() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria);
    } catch (error: any) {
      alert("Categoria não encontrada!");
      console.error(error);
      retornar();
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function retornar() {
    navigate("/categorias");
  }

  async function deletarCategoria() {
    setIsLoading(true);

    try {
      await deletar(`/categorias/${id}`);
      alert("Categoria deletada com sucesso!");
    } catch (error: any) {
      alert("Erro ao deletar a categoria.");
      console.error(error);
    }

    setIsLoading(false);
    retornar();
  }

  return (
    <div className="container flex flex-col items-center justify-center px-2 pt-4 mx-auto">
      <h1 className="my-8 text-3xl text-center md:text-4xl">
        Deletar Categoria
      </h1>
      <p className="mb-6 text-base text-center font-semibold text-slate-700 md:text-lg">
        Você tem certeza de que deseja apagar a categoria a seguir?
      </p>

      <div className="flex flex-col w-full max-w-md overflow-hidden border rounded-2xl md:max-w-lg shadow-md border-slate-200">
        <header className="py-2 px-6 text-lg font-bold text-white bg-indigo-900 uppercase tracking-wide">
          Categoria
        </header>

        <p className="h-full p-8 text-3xl text-center text-slate-800 bg-white">
          {categoria.nome}
        </p>

        <div className="flex border-t border-slate-200">
          <button
            className="flex justify-center items-center w-full py-3 text-slate-100 bg-red-500 hover:bg-red-600 transition-colors"
            onClick={retornar}
            title="Cancelar"
          >
            <XIcon size={24} weight="bold" />
          </button>

          <button
            className="flex justify-center items-center w-full py-3 text-slate-100 bg-indigo-500 hover:bg-indigo-600 transition-colors"
            onClick={deletarCategoria}
            title="Confirmar Exclusão"
          >
            {isLoading ? (
              <ClipLoader color="#ffffff" size={24} />
            ) : (
              <CheckIcon size={24} weight="bold" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria;
