import { criarStore } from './state/store.js';
import { disciplinaService } from './services/disciplinaService.js';
import { atividadeService } from './services/atividadeService.js';
import { disciplinaView } from './ui/disciplinaView.js';
import { atividadeView } from './ui/atividadeView.js';
import { aviso } from './ui/aviso.js';

// Estados
const disciplinas = criarStore({
  status: 'carregando',
  disciplinas: [],
  erro: null,
  editandoId: null,
  salvando: false,
});

const atividades = criarStore({
  status: 'carregando',
  atividades: [],
  erro: null,
  editandoId: null,
  salvando: false,
});

// Renderização reativa
disciplinas.assinar(disciplinaView.render);
atividades.assinar(atividadeView.render);

disciplinas.assinar((estado) => {
  atividadeView.preencherDisciplinas(estado.disciplinas);
});

// DISCIPLINAS
async function carregarDisciplinas() {
  disciplinas.set({ status: 'carregando', erro: null });

  try {
    const lista = await disciplinaService.listar();
    disciplinas.set({
      status: lista.length ? 'sucesso' : 'vazio',
      disciplinas: lista,
    });
  } catch (e) {
    disciplinas.set({ status: 'erro', erro: e.message });
  }
}

async function salvarDisciplina(dados) {
  const { editandoId } = disciplinas.get();
  aviso.limpar();
  disciplinas.set({ salvando: true });

  try {
    if (editandoId) {
      await disciplinaService.atualizar(editandoId, dados);
    } else {
      await disciplinaService.criar(dados);
    }

    aviso.sucesso(editandoId
      ? 'Disciplina atualizada.'
      : 'Disciplina cadastrada.');

    disciplinaView.limparForm();
    disciplinas.set({ editandoId: null });
    await carregarDisciplinas();
  } catch (e) {
    aviso.erro(e.message);
  } finally {
    disciplinas.set({ salvando: false });
  }
}

function editarDisciplina(id) {
  const disciplina = disciplinas.get().disciplinas.find((d) => d.id === id);
  if (!disciplina) return;

  disciplinaView.preencherForm(disciplina);
  disciplinas.set({ editandoId: id });
}

function cancelarEdicaoDisciplina() {
  disciplinaView.limparForm();
  disciplinas.set({ editandoId: null });
}

async function removerDisciplina(id) {
  if (!confirm(`Remover a disciplina #${id}?`)) return;

  aviso.limpar();

  try {
    await disciplinaService.remover(id);
    aviso.sucesso('Disciplina removida.');

    if (disciplinas.get().editandoId === id) {
      cancelarEdicaoDisciplina();
    }

    await carregarDisciplinas();
    await carregarAtividades();
  } catch (e) {
    aviso.erro(e.message);
  }
}

// ATIVIDADES
async function carregarAtividades() {
  atividades.set({ status: 'carregando', erro: null });

  try {
    const lista = await atividadeService.listar();
    atividades.set({
      status: lista.length ? 'sucesso' : 'vazio',
      atividades: lista,
    });
  } catch (e) {
    atividades.set({ status: 'erro', erro: e.message });
  }
}

async function salvarAtividade(dados) {
  const { editandoId } = atividades.get();
  aviso.limpar();
  atividades.set({ salvando: true });

  try {
    if (editandoId) {
      await atividadeService.atualizar(editandoId, dados);
    } else {
      await atividadeService.criar(dados);
    }

    aviso.sucesso(editandoId
      ? 'Atividade atualizada.'
      : 'Atividade cadastrada.');

    atividadeView.limparForm();
    atividades.set({ editandoId: null });
    await carregarAtividades();
  } catch (e) {
    aviso.erro(e.message);
  } finally {
    atividades.set({ salvando: false });
  }
}

function editarAtividade(id) {
  const atividade = atividades.get().atividades.find((a) => a.id === id);
  if (!atividade) return;

  atividadeView.preencherForm(atividade);
  atividades.set({ editandoId: id });
}

function cancelarEdicaoAtividade() {
  atividadeView.limparForm();
  atividades.set({ editandoId: null });
}

async function removerAtividade(id) {
  if (!confirm(`Remover a atividade #${id}?`)) return;

  aviso.limpar();

  try {
    await atividadeService.remover(id);
    aviso.sucesso('Atividade removida.');

    if (atividades.get().editandoId === id) {
      cancelarEdicaoAtividade();
    }

    await carregarAtividades();
  } catch (e) {
    aviso.erro(e.message);
  }
}

// Eventos das telas
disciplinaView.aoEnviar(salvarDisciplina);
disciplinaView.aoCancelar(cancelarEdicaoDisciplina);
disciplinaView.aoRecarregar(carregarDisciplinas);
disciplinaView.aoClicarNaLista({
  editar: editarDisciplina,
  remover: removerDisciplina,
});

atividadeView.aoEnviar(salvarAtividade);
atividadeView.aoCancelar(cancelarEdicaoAtividade);
atividadeView.aoRecarregar(carregarAtividades);
atividadeView.aoClicarNaLista({
  editar: editarAtividade,
  remover: removerAtividade,
});

// Inicialização
carregarDisciplinas();
carregarAtividades();
