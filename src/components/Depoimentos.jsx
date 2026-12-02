
const depoimentosList = [
    {
        id: 1,
        texto: "Encontrei minha vaga atual scrollando num sábado. Aplicação em dois cliques.",
        nome: "Lucas Vergara",
        cargo: "Software Engineer - SATC"
    },
    {
        id: 2,
        texto: "Consegui encontrar oportunidades na minha área de forma rápida e simples.",
        nome: "Mariana Costa",
        cargo: "UX/UI Designer"
    },
    {
        id: 3,
        texto: "A plataforma facilitou minha busca por vagas em empresas de tecnologia.",
        nome: "Rafael Almeida",
        cargo: "Desenvolvedor Back-end"
    }
];

function Depoimentos() {
    return (
        <div className="depoimentos">
            {depoimentosList.map(item => (
                <div className="depoimento-card" key={item.id}>
                    <p>{item.texto}</p>
                    <span className="depoimento-nome">
                        {item.nome}
                    </span>
                    <span className="depoimento-cargo">
                        {item.cargo}
                    </span>
                </div>
            ))}
        </div>
    )
}

export default Depoimentos;
