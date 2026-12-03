class UsuarioService {
    constructor(repositorio) {
        this.repo = repositorio;
    }

    async listarUsuarios() {
        return await this.repo.listar();
    }

    async crearUsuario(nuevoUsuario) {
        const usuarios = await this.repo.listar();
        const existe = usuarios.find(u => u.correo === nuevoUsuario.correo);
        if (existe) {
            throw new Error('El correo ya está registrado.');
        }
        return await this.repo.crear(nuevoUsuario);
    }

    async editarUsuario(usuarioEditado) {
        return await this.repo.editar(usuarioEditado);
    }

    async eliminarUsuario(id) {
        return await this.repo.eliminar(id);
    }

    async login(correo, clave) {
        const respuesta = await new ApiClient().pedir('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ correo, clave })
        });
        localStorage.setItem('token', respuesta.token);
        return respuesta.usuario;
    }
}