class ApiCultivoRepository extends CultivoRepository {
    constructor() {
        super();
        this.api = new ApiClient();
        this.base = '/api/cultivos';
    }

    async obtenerTodos() {
        return await this.api.pedir(this.base);
    }

    async obtenerPorId(id) {
        try {
            return await this.api.pedir(this.base + '/' + encodeURIComponent(id));
        } catch (e) {
            if (e.status === 404) return undefined;
            throw e;
        }
    }

    async crear(cultivo) {
        return await this.api.pedir(this.base, {
            method: 'POST',
            body: JSON.stringify(cultivo)
        });
    }

    async actualizar(cultivo) {
        const { id, ...datos } = cultivo;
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