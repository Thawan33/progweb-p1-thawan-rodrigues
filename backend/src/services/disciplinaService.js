
import { disciplinaModel } from '../models/disciplinaModel.js';
import { atividadeModel } from '../models/atividadeModel.js';
import { erro } from '../utils/erro.js';

export const disciplinaService = {
  listar() {
    return disciplinaModel.listar();
  },

  buscarPorId(id) {
    const disciplina = disciplinaModel.buscarPorId(id);
    if (!disciplina) throw erro(404, 'Disciplina nÃ£o encontrada');
    return disciplina;
  },

  criar({ nome, professor, periodo } = {}) {
    // Regra 1: nome e periodo sÃ£o obrigatÃ³rios
    if (!nome || !periodo) {
      throw erro(400, 'Campos "nome" e "periodo" sÃ£o obrigatÃ³rios');
    }

    // Regra 2: nÃ£o pode repetir nome no mesmo perÃ­odo
    if (disciplinaModel.existeNomeNoPeriodo(nome, periodo)) {
      throw erro(409, 'JÃ¡ existe uma disciplina com este nome neste perÃ­odo');
    }

    return disciplinaModel.inserir({ nome, professor, periodo });
  },

  atualizar(id, dados = {}) {
    const disciplina = disciplinaModel.buscarPorId(id);
    if (!disciplina) throw erro(404, 'Disciplina nÃ£o encontrada');

    const dadosAtualizados = { ...disciplina, ...dados };

    // Regra 1: nome e periodo continuam obrigatÃ³rios
    if (!dadosAtualizados.nome || !dadosAtualizados.periodo) {
      throw erro(400, 'Campos "nome" e "periodo" sÃ£o obrigatÃ³rios');
    }

    // Regra 2: nÃ£o pode repetir nome no mesmo perÃ­odo
    if (
      disciplinaModel.existeNomeNoPeriodo(
        dadosAtualizados.nome,
        dadosAtualizados.periodo,
        id
      )
    ) {
      throw erro(409, 'JÃ¡ existe uma disciplina com este nome neste perÃ­odo');
    }

    return disciplinaModel.atualizar(id, dadosAtualizados);
  },

  remover(id) {
    const disciplina = disciplinaModel.buscarPorId(id);
    if (!disciplina) throw erro(404, 'Disciplina nÃ£o encontrada');

    const atividades = atividadeModel.listar(id);

    if (atividades.length > 0) {
      throw erro(409, 'Disciplina possui atividades. Remova as atividades primeiro.');
    }

    disciplinaModel.remover(id);
  },
};



