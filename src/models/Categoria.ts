import type Produto from "./Produto";

export default interface Categoria {
    tipo: string;
    id: number;
    nome: string;
    produto?: Produto[] | null;
}