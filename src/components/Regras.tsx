const REGRAS = [
  {
    numero: 1,
    titulo: 'Respeito',
    texto: 'Seja respeitoso com outros jogadores e com a equipe. Não será tolerado assédio, discriminação, linguagem ofensiva ou comportamento disruptivo. A comunicação deve ser sempre respeitosa. Insultar outros jogadores ou tentar atrapalhar o jogo pode resultar em punições.',
  },
  {
    numero: 2,
    titulo: 'Bugs e exploits',
    texto: 'Se você descobrir bugs ou exploits no jogo, reporte imediatamente a um membro da equipe através do Discord. Explorar bugs de forma consciente para benefício próprio é estritamente proibido e resultará em punições ou banimento da conta. Reportar bugs nos ajuda a melhorar o jogo para todos.',
  },
  {
    numero: 3,
    titulo: 'Nomes apropriados',
    texto: 'Os nomes de personagens, clãs e alianças devem ser apropriados. Nomes ofensivos, discriminatórios ou que se passem por membros da equipe são proibidos. A administração se reserva o direito de forçar a alteração de nomes considerados inadequados.',
  },
  {
    numero: 4,
    titulo: 'Venda por dinheiro real',
    texto: 'A venda de itens do jogo, contas ou serviços por dinheiro real é estritamente proibida. Todas as transações devem ser realizadas exclusivamente com a moeda do jogo. Transações fora do jogo não serão reconhecidas nem respaldadas pela administração.',
  },
  {
    numero: 5,
    titulo: 'Spam e divulgação',
    texto: 'Spam excessivo nos chats e a divulgação de outros servidores são proibidos. Isso inclui mensagens repetidas, uso excessivo de letras maiúsculas e qualquer conteúdo promocional de outros jogos ou serviços. Mantenha a comunicação relevante e respeitosa.',
  },
  {
    numero: 6,
    titulo: 'Segurança da conta',
    texto: 'Você é responsável pela segurança da sua conta. Recomendamos o uso de senhas fortes e únicas, e que não compartilhe suas informações de login. O compartilhamento de conta é feito por sua conta e risco, e a administração não intervirá em disputas entre jogadores que compartilham contas.',
  },
  {
    numero: 7,
    titulo: 'Doações',
    texto: 'As doações não são reembolsáveis. Elas são contribuições voluntárias para apoiar o desenvolvimento e a manutenção do servidor. Os benefícios obtidos por meio de doações ficam vinculados à conta e não podem ser transferidos.',
  },
  {
    numero: 8,
    titulo: 'Economia e balanceamento',
    texto: 'Ações que prejudiquem a economia ou o balanceamento do jogo são proibidas. Isso inclui o uso de scripts automatizados (bots), macros para automação ou tentativas de derrubar o servidor. Nossos sistemas de detecção monitoram constantemente essas atividades.',
  },
  {
    numero: 9,
    titulo: 'Programas de terceiros',
    texto: 'O uso de programas de terceiros para obter vantagens é proibido. Isso inclui, mas não se limita a, bots, editores de pacotes e outras ferramentas que modifiquem os dados do jogo. Jogar de forma justa garante uma experiência melhor para todos.',
  },
  {
    numero: 10,
    titulo: 'Decisões da administração',
    texto: 'A administração se reserva o direito de modificar estas regras, aplicar punições ou tomar qualquer ação necessária para manter a integridade do servidor e a experiência dos jogadores. Todas as decisões da administração são finais.',
  },
]

function Regras() {
  return (
    <section
      id="regras"
      className="relative min-h-screen py-12 px-6 md:px-12 overflow-y-auto bg-dark-2"
    >
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 border-b border-gold/40 pb-3">
          Regras do Servidor
        </h1>
        <p className="text-white/70 text-sm mb-8">
          Leia e respeite estas regras para uma experiência justa e agradável para todos.
        </p>

        <ol className="space-y-6">
          {REGRAS.map((regra) => (
            <li
              key={regra.numero}
              className="flex gap-4 rounded-lg border border-dark-3 bg-dark-3/50 p-4 md:p-5"
            >
              <span
                className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/20 text-gold font-bold flex items-center justify-center text-sm"
                aria-hidden
              >
                {regra.numero}
              </span>
              <div>
                <h2 className="text-lg font-semibold text-gold-light mb-1">
                  {regra.numero} – {regra.titulo}
                </h2>
                <p className="text-white/85 text-sm leading-relaxed">{regra.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Regras
