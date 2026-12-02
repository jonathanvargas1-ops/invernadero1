class ApiInvernaderoRepository extends InvernaderoRepository {
    constructor() {
        super();
        this.api = new ApiClient();
        this.base = '/api/invernaderos';
    }

    async listar() {
        return await this.api.pedir(this.base);
    }

    async crear(invernadero) {
        return await this.api.pedir(this.base, {
            method: 'POST',
            body: JSON.stringify(invernadero)
        });
    }

    async editar(invernadero) {
        const { id, ...datos } = invernadero;
        return await this.api.pedir(this.base + '/' + encodeURIComponent(id), {
            method: 'PUT',
            body: JSON.stringify(datos)
        });
    }

    async eliminar(id) {
        await this.api.pedir(this.base + '/' + encodeURIComponent(id), { method: 'DELETE' });
        return true;
    }
}