# Fluxo — Kanban de operações de TI

**[Abrir demonstração pública](https://rodrigo-nunes-portfolio-ti.charmingpigeon128.chatgpt.site/kanban-board-react/)** · [Vitrine do portfólio](https://rodrigo-nunes-portfolio-ti.charmingpigeon128.chatgpt.site/)

Quadro local de trabalho voltado a rotinas de suporte e operações de TI.

## Funcionalidades
- Cadastro, edição, remoção e mudança de etapa
- Prioridade, categoria e prazo; indicadores de tarefas atrasadas
- Arrastar e soltar e seletor de etapa utilizável pelo teclado
- Busca, filtro por prioridade, persistência local e restauração dos dados de exemplo

## Executar localmente

Requer Node.js 22.12 ou superior.

```bash
npm ci
npm run dev
```

Siga o endereço exibido no terminal.

```bash
npm test
npm run build
```

O GitHub Actions executa os testes de domínio e a compilação em cada alteração. A camada de regras está em `src/domain.js`, separada da interface React.

## Escopo

Demonstração sem servidor, autenticação real ou dados de terceiros. Os registros são locais ao navegador.
