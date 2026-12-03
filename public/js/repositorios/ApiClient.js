class ApiClient {
    async pedir(ruta, opciones = {}) {
        const token = localStorage.getItem('token');
        const respuesta = await fetch(ruta, {
            ...opciones,
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: 'Bearer ' + token } : {}),
                ...(opciones.headers || {})
            }
        });

                if (respuesta.status === 401 && !ruta.startsWith('/api/auth/')) {
            localStorage.removeItem('token');
            window.location.href = 'login.html';
            throw new Error('Sesión expirada. Inicia sesión nuevamente.');
        }
        if (respuesta.status === 204) return null;

        let cuerpo = null;
        try { cuerpo = await respuesta.json(); } catch (e) {}

        if (!respuesta.ok) {
            const error = new Error((cuerpo && cuerpo.error) || 'Error ' + respuesta.status);
            error.status = respuesta.status;
            throw error;
        }
        return cuerpo;
    }
}