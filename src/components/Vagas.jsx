import { useState } from "react";
import vagaList from "../data/vagas";
import VagaCard from "./VagaCard";

function Vagas() {

    const [tipos, setTipos] = useState([]);
    const [areas, setAreas] = useState([]);
    const [localizacoes, setLocalizacoes] = useState([]);

    // Adicionar ou remover um filtro
    function alterarFiltro(valor, setFiltro) {
        setFiltro(anterior => {
            if (anterior.includes(valor)) {
                return anterior.filter(item => item !== valor);
            }

            return [...anterior, valor];
        });
    }

    // Limpar todos os filtros
    function limparFiltros(event) {
        event.preventDefault();

        setTipos([]);
        setAreas([]);
        setLocalizacoes([]);
    }

    // Filtrar a lista de vagas
    const vagasFiltradas = vagaList.filter(vaga => {

        const tipoVaga = ["CLT", "PJ", "CLT/PJ"].includes(vaga.modelo)
            ? "Efetivo"
            : vaga.modelo;

        const filtroTipo =
            tipos.length === 0 || tipos.includes(tipoVaga);

        const filtroArea =
            areas.length === 0 || areas.includes(vaga.area);

        const filtroLocalizacao =
            localizacoes.length === 0 ||
            localizacoes.includes(vaga.localizacao);

        return filtroTipo && filtroArea && filtroLocalizacao;
    });

    return (
        <>
            <main>
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>

                    <span>
                        {vagasFiltradas.length} vagas - atualizado agora
                    </span>
                </div>

                {
                    vagasFiltradas.length === 0 ? (

                        <div className="empty-state">
                            <h3>Nenhuma vaga encontrada</h3>
                        </div>

                    ) : (

                        vagasFiltradas.map((vaga) => (
                            <VagaCard
                                id={vaga.id}
                                key={vaga.id}
                                empresa={vaga.empresa}
                                cargo={vaga.cargo}
                                salario={vaga.salario}
                                modelo={vaga.modelo}
                                area={vaga.area}
                                publicada={vaga.publicada}
                                localizacao={vaga.localizacao}
                            />
                        ))

                    )
                }

            </main>

            <aside>
                <div className="conteudo__header">
                    <h3>Filtros</h3>

                    <a
                        id="btn-limpar"
                        href=""
                        onClick={limparFiltros}
                    >
                        limpar
                    </a>
                </div>

                <div className="alert">
                    Filtros limpos!
                </div>

                <div className="conteudo__filter">
                    <p>Tipo de vaga</p>

                    <label htmlFor="ck-efetivo">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-efetivo"
                            id="ck-efetivo"
                            checked={tipos.includes("Efetivo")}
                            onChange={() =>
                                alterarFiltro("Efetivo", setTipos)
                            }
                        /> Efetivo
                    </label>

                    <label htmlFor="ck-estagio">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-estagio"
                            id="ck-estagio"
                            checked={tipos.includes("Estagio")}
                            onChange={() =>
                                alterarFiltro("Estagio", setTipos)
                            }
                        /> Estágio
                    </label>

                    <label htmlFor="ck-meio">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-meio"
                            id="ck-meio"
                            checked={tipos.includes("Meio período")}
                            onChange={() =>
                                alterarFiltro("Meio período", setTipos)
                            }
                        /> Meio período
                    </label>
                </div>

                <div className="conteudo__filter">
                    <p>Área</p>

                    <label htmlFor="ck-engenharia">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-engenharia"
                            id="ck-engenharia"
                            checked={areas.includes("Engenharia")}
                            onChange={() =>
                                alterarFiltro("Engenharia", setAreas)
                            }
                        /> Engenharia
                    </label>

                    <label htmlFor="ck-design">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-design"
                            id="ck-design"
                            checked={areas.includes("Design")}
                            onChange={() =>
                                alterarFiltro("Design", setAreas)
                            }
                        /> Design
                    </label>

                    <label htmlFor="ck-gestao">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-gestao"
                            id="ck-gestao"
                            checked={areas.includes("Gestão")}
                            onChange={() =>
                                alterarFiltro("Gestão", setAreas)
                            }
                        /> Gestão
                    </label>
                </div>

                <div className="conteudo__filter">
                    <p>Localização</p>

                    <label htmlFor="ck-sp">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-sp"
                            id="ck-sp"
                            checked={localizacoes.includes("São Paulo")}
                            onChange={() =>
                                alterarFiltro("São Paulo", setLocalizacoes)
                            }
                        /> São Paulo
                    </label>

                    <label htmlFor="ck-sc">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-sc"
                            id="ck-sc"
                            checked={localizacoes.includes("Santa Catarina")}
                            onChange={() =>
                                alterarFiltro("Santa Catarina", setLocalizacoes)
                            }
                        /> Santa Catarina
                    </label>

                    <label htmlFor="ck-rs">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-rs"
                            id="ck-rs"
                            checked={localizacoes.includes("Rio Grande do Sul")}
                            onChange={() =>
                                alterarFiltro("Rio Grande do Sul", setLocalizacoes)
                            }
                        /> Rio Grande do Sul
                    </label>
                </div>
            </aside>
        </>
    )
}

export default Vagas;
