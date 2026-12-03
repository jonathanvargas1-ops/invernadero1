class ApiUsuarioRepository extends UsuarioRepository {
  constructor() {
    super();
    this.url = "/api/usuarios";
  }

  async pedir(ruta, opciones) {
    const respuesta = await fetch(ruta, opciones);
    if (respuesta.status === 204) {
      return null;
    }
    const cuerpo = await respuesta.json();
    if (!respuesta.ok) {
      throw new Error(cuerpo.error);
    }
    return cuerpo;
  }
  async listar() {
    return await this.pedir(this.url);
  }
  async crear(usuario) {
    const opciones = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nombre: usuario.nombre,
        correo: usuario.correo,
        clave: usuario.clave,
        rol: usuario.rol
      })
    };
    return await this.pedir(this.url, opciones);
  }