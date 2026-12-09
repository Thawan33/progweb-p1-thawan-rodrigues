const el = {
  form: document.querySelector('#form-atividade'),
  titulo: document.querySelector('#ativ-titulo'),
  tipo: document.querySelector('#ativ-tipo'),
  dataPrazo: document.querySelector('#ativ-data'),
  status: document.querySelector('#ativ-status'),
  disciplina: document.querySelector('#ativ-disciplina'),
  cancelar: document.querySelector('#ativ-cancelar'),
  salvar: document.querySelector('#ativ-salvar'),
  carregando: document.querySelector('#atividades-carregando'),
  erro: document.querySelector('#atividades-erro'),
  erroMsg: document.querySelector('#atividades-erro-msg'),
  recarregar: document.querySelector('#atividades-recarregar'),
  vazio: document.querySelector('#atividades-vazio'),
  sucesso: document.querySelector('#atividades-sucesso'),
  linhas: document.querySelector('#atividades-linhas'),
};

let disciplinasAtuais = [];

function celula(valor) {
  const td = document.createElement('td');
  td.textContent = valor ?? '—';
  return td;
}

function botao(texto, acao, id, classe) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `btn btn-sm ${classe} me-1`;
  button.textContent = texto;
  button.dataset.acao = acao;
  button.dataset.id = id;
  return button;
}

function linha(atividade) {
  const tr = document.createElement('tr');
  const disciplina = disciplinasAtuais.find(
    (d) => d.id === atividade.disciplinaId
  );

  tr.append(
    celula(atividade.id),
    celula(atividade.titulo),
    celula(atividade.tipo),
    celula(atividade.dataPrazo),
    celula(atividade.status),
    celula(disciplina?.nome ?? `#${atividade.disciplinaId}`)
  );

  const acoes = document.createElement('td');
  acoes.append(
    botao('Editar', 'editar', atividade.id, 'btn-outline-primary'),
    botao('Remover', 'remover', atividade.id, 'btn-outline-danger')
  );
  tr.append(acoes);
  return tr;
}

export const atividadeView = {
  render({ status, atividades = [], erro, editandoId, salvando }) {
    el.carregando.classList.toggle('d-none', status !== 'carregando');
    el.erro.classList.toggle('d-none', status !== 'erro');
    el.vazio.classList.toggle('d-none', status !== 'vazio');
    el.sucesso.classList.toggle('d-none', status !== 'sucesso');

    el.erroMsg.textContent = erro ?? '';
    el.linhas.replaceChildren();

    atividades.forEach((atividade) => {
      el.linhas.append(linha(atividade));
    });

    el.salvar.disabled = Boolean(salvando);
    el.salvar.textContent = salvando
      ? 'Salvando...'
      : editandoId
        ? 'Atualizar atividade'
        : 'Cadastrar atividade';
  },

  preencherDisciplinas(disciplinas) {
    disciplinasAtuais = disciplinas;
    const selecionada = el.disciplina.value;

    const opcoes = disciplinas.map(
      (d) => new Option(`${d.nome} (#${d.id})`, d.id)
    );

    el.disciplina.replaceChildren(
      new Option('Selecione uma disciplina...', ''),
      ...opcoes
    );

    if (disciplinas.some((d) => String(d.id) === selecionada)) {
      el.disciplina.value = selecionada;
    }
  },

  preencherForm(atividade) {
    el.titulo.value = atividade.titulo;
    el.tipo.value = atividade.tipo;
    el.dataPrazo.value = atividade.dataPrazo;
    el.status.value = atividade.status;
    el.disciplina.value = String(atividade.disciplinaId);
    el.salvar.scrollIntoView({ behavior: 'smooth', block: 'center' });
  },

  limparForm() {
    el.form.reset();
    el.status.value = 'PENDENTE';
  },

  aoEnviar(callback) {
    el.form.addEventListener('submit', (event) => {
      event.preventDefault();
      callback({
        titulo: el.titulo.value,
        tipo: el.tipo.value,
        dataPrazo: el.dataPrazo.value,
        status: el.status.value,
        disciplinaId: el.disciplina.value,
      });
    });
  },

  aoCancelar(callback) {
    el.cancelar.addEventListener('click', callback);
  },

  aoRecarregar(callback) {
    el.recarregar.addEventListener('click', callback);
  },

  aoClicarNaLista(callbacks) {
    el.linhas.addEventListener('click', (event) => {
      const botao = event.target.closest('button[data-acao]');
      if (!botao) return;

      const id = Number(botao.dataset.id);
      if (botao.dataset.acao === 'editar') callbacks.editar(id);
      if (botao.dataset.acao === 'remover') callbacks.remover(id);
    });
  },
};
