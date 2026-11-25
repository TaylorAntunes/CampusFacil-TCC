export class InstitutionalEmailRequiredError extends Error {
  constructor() {
    super('O cadastro é permitido apenas com e-mail institucional @aluno.ifce.edu.br.')
  }
}
