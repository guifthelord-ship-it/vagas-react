
import { useState } from "react";
import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function PublicarVaga() {

    const [empresa, setEmpresa] = useState("");
    const [cargo, setCargo] = useState("");
    const [salario, setSalario] = useState("");
    const [modelo, setModelo] = useState("");
    const [area, setArea] = useState("");
    const [localizacao, setLocalizacao] = useState("");

    const [erros, setErros] = useState({});
    const [sucesso, setSucesso] = useState(false);

    function salvar() {
    }

    function validarFormulario(event) {

        event.preventDefault();

        const novosErros = {};

        setSucesso(false);

        if (empresa.trim() === "") {
            novosErros.empresa = "Informe o nome da empresa.";
        }

        if (cargo.trim() === "") {
            novosErros.cargo = "Informe o cargo.";
        }

        if (salario.trim() === "") {
            novosErros.salario = "Informe o salário.";
        }

        if (modelo === "") {
            novosErros.modelo = "Selecione o modelo.";
        }

        if (area === "") {
            novosErros.area = "Selecione a área.";
        }

        if (localizacao === "") {
            novosErros.localizacao = "Selecione a localização.";
        }

        setErros(novosErros);

        if (Object.keys(novosErros).length > 0) {
            return;
        }

        salvar();

        setSucesso(true);
    }

    function limparFormulario() {

        setEmpresa("");
        setCargo("");
        setSalario("");
        setModelo("");
        setArea("");
        setLocalizacao("");

        setErros({});
        setSucesso(false);
    }

    return (
        <div className="publicar-pagina">

            <Header />

            <main className="publicar-container">

                <Link to="/home" className="publicar-voltar">
                    ← Voltar para vagas
                </Link>

                <div className="publicar-card">

                    <h1>Publicar vaga</h1>

                    <p className="publicar-descricao">
                        Preencha as informações abaixo para
                        publicar uma nova oportunidade.
                    </p>

                    <form
                        className="publicar-form"
                        onSubmit={validarFormulario}
                        noValidate
                    >

                        {/* Empresa */}
                        <div className="publicar-campo">

                            <label htmlFor="empresa">
                                Empresa *
                            </label>

                            <input
                                type="text"
                                id="empresa"
                                placeholder="Ex.: Tech Solutions"
                                value={empresa}
                                onChange={(event) =>
                                    setEmpresa(event.target.value)
                                }
                            />

                            {erros.empresa && (
                                <span className="publicar-erro">
                                    {erros.empresa}
                                </span>
                            )}

                        </div>

                        {/* Cargo */}
                        <div className="publicar-campo">

                            <label htmlFor="cargo">
                                Cargo *
                            </label>

                            <input
                                type="text"
                                id="cargo"
                                placeholder="Ex.: Desenvolvedor Front-end"
                                value={cargo}
                                onChange={(event) =>
                                    setCargo(event.target.value)
                                }
                            />

                            {erros.cargo && (
                                <span className="publicar-erro">
                                    {erros.cargo}
                                </span>
                            )}

                        </div>

                        {/* Salário */}
                        <div className="publicar-campo">

                            <label htmlFor="salario">
                                Salário *
                            </label>

                            <input
                                type="text"
                                id="salario"
                                placeholder="Ex.: R$ 5.000,00"
                                value={salario}
                                onChange={(event) =>
                                    setSalario(event.target.value)
                                }
                            />

                            {erros.salario && (
                                <span className="publicar-erro">
                                    {erros.salario}
                                </span>
                            )}

                        </div>

                        {/* Modelo */}
                        <div className="publicar-campo">

                            <label htmlFor="modelo">
                                Modelo *
                            </label>

                            <select
                                id="modelo"
                                value={modelo}
                                onChange={(event) =>
                                    setModelo(event.target.value)
                                }
                            >
                                <option value="">
                                    Selecione o modelo
                                </option>

                                <option value="CLT">CLT</option>
                                <option value="PJ">PJ</option>
                                <option value="CLT/PJ">CLT/PJ</option>
                                <option value="Estagio">Estágio</option>
                                <option value="Meio período">
                                    Meio período
                                </option>

                            </select>

                            {erros.modelo && (
                                <span className="publicar-erro">
                                    {erros.modelo}
                                </span>
                            )}

                        </div>

                        {/* Área */}
                        <div className="publicar-campo">

                            <label htmlFor="area">
                                Área *
                            </label>

                            <select
                                id="area"
                                value={area}
                                onChange={(event) =>
                                    setArea(event.target.value)
                                }
                            >
                                <option value="">
                                    Selecione a área
                                </option>

                                <option value="Engenharia">
                                    Engenharia
                                </option>

                                <option value="Design">
                                    Design
                                </option>

                                <option value="Gestão">
                                    Gestão
                                </option>

                            </select>

                            {erros.area && (
                                <span className="publicar-erro">
                                    {erros.area}
                                </span>
                            )}

                        </div>

                        {/* Localização */}
                        <div className="publicar-campo">

                            <label htmlFor="localizacao">
                                Localização *
                            </label>

                            <select
                                id="localizacao"
                                value={localizacao}
                                onChange={(event) =>
                                    setLocalizacao(event.target.value)
                                }
                            >
                                <option value="">
                                    Selecione a localização
                                </option>

                                <option value="São Paulo">
                                    São Paulo
                                </option>

                                <option value="Santa Catarina">
                                    Santa Catarina
                                </option>

                                <option value="Rio Grande do Sul">
                                    Rio Grande do Sul
                                </option>

                            </select>

                            {erros.localizacao && (
                                <span className="publicar-erro">
                                    {erros.localizacao}
                                </span>
                            )}

                        </div>

                        {/* Mensagem geral de erro */}
                        {Object.keys(erros).length > 0 && (
                            <div className="publicar-mensagem-erro">
                                Preencha todos os campos obrigatórios.
                            </div>
                        )}

                        {/* Mensagem de sucesso */}
                        {sucesso && (
                            <div className="publicar-sucesso">
                                Vaga publicada com sucesso!
                            </div>
                        )}

                        {/* Botões */}
                        <div className="publicar-botoes">

                            <button
                                type="submit"
                                className="publicar-salvar"
                            >
                                Salvar vaga
                            </button>

                            <button
                                type="button"
                                className="publicar-limpar"
                                onClick={limparFormulario}
                            >
                                Limpar formulário
                            </button>

                        </div>

                    </form>

                </div>

            </main>

            <Footer />

        </div>
    );
}

export default PublicarVaga;
