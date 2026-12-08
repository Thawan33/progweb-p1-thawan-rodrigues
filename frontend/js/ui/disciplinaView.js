const el = {
  form: document.querySelector('#form-disciplina'),
  salvar: document.querySelector('#disc-salvar'),
  cancelar: document.querySelector('#disc-cancelar'),
  carregando: document.querySelector('#disciplinas-carregando'),
  erro: document.querySelector('#disciplinas-erro'),
  erroMsg: document.querySelector('#disciplinas-erro-msg'),
  recarregar: document.querySelector('#disciplinas-recarregar'),
  vazio: document.querySelector('#disciplinas-vazio'),
  sucesso: document.querySelector('#disciplinas-sucesso'),
  linhas: document.querySelector('#disciplinas-linhas'),
};

function celula(texto, classe = '') {
  const td = document.createElement('td');
  td.textContent = texto ?? '—';
  td.className = classe;
  return td;
}

function botao(texto, acao, id, classe) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = texto;
  b.className = `btn btn-sm ${classe}`;
  b.dataset.acao = acao;
  b.dataset.id = id;
  return b;
}

function linha(disciplina, editandoId) {
  const tr = document.createElement('tr');
  if (disciplina.id === editandoId) tr.className = 'editando';

  const acoes = celula('', 'text-end text-nowrap');
  acoes.append(
    botao('Editar', 'editar', disciplina.id, 'btn-outline-primary me-1'),
    botao('Remover', 'remover', disciplina.id, 'btn-outline-danger'),
  );

  tr.append(
    celula(disciplina.id),
    celula(disciplina.nome),
    celula(disciplina.professor),
    celula(disciplina.periodo),
    acoes,
  );
  return tr;
}

export const disciplinaView = {
  render({ status, disciplinas, erro, editandoId, salvando }) {
    el.carregando.classList.toggle('d-none', status !== 'carregando');
    el.erro.classList.toggle('d-none', status !== 'erro');
    el.vazio.classList.toggle('d-none', status !== 'vazio');
    el.sucesso.classList.toggle('d-none', status !== 'sucesso');

    el.erroMsg.textContent = erro ?? '';
    el.linhas.replaceChildren(...disciplinas.map((d) => linha(d, editandoId)));

    el.salvar.disabled = salvando;
    el.salvar.textContent = salvando
      ? 'Salvando…'
      : editandoId ? 'Salvar alterações' : 'Cadastrar disciplina';

    el.cancelar.classList.toggle('d-none', !editandoId);
  },

  preencherForm(disciplina) {
    el.form.nome.value = disciplina.nome;
    el.form.professor.value = disciplina.professor ?? '';
    el.form.periodo.value = disciplina.periodo;
    el.form.nome.focus();
  },

  limparForm() {
    el.form.reset();
  },

  aoEnviar(fn) {
    el.form.addEventListener('submit', (evento) => {
      evento.preventDefault();
      fn(Object.fromEntries(new FormData(el.form)));
    });
  },

  aoCancelar(fn) {
    el.cancelar.addEventListener('click', fn);
  },

  aoRecarregar(fn) {
    el.recarregar.addEventListener('click', fn);
  },

  aoClicarNaLista({ editar, remover }) {
    el.linhas.addEventListener('click', (evento) => {
      const alvo = evento.target.closest('button[data-acao]');
      if (!alvo) return;

      const id = Number(alvo.dataset.id);
      if (alvo.dataset.acao === 'editar') editar(id);
      if (alvo.dataset.acao === 'remover') remover(id);
    });
  },
};
