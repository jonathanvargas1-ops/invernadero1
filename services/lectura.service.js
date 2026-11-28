class LecturaService {
constructor(repositorio) {
    this.repositorio = repositorio; 

}
async listar() {
    return this.repositorio.listar();   
}}

module.exports = { LecturaService };