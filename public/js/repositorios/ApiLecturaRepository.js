class ApiLecturaRepository extends LecturaRepository {
    constructor(){
        super();
        this.url = "/api/lecturas";
    }
async pedir (ruta, opciones={}){
    const respuesta = await fetch( ruta,{ 
        ...opciones,
        headers:{'Content-Type': 'application/json', Authorization: `Bearer ` + localStorage.getItem('token')},
});
    if (respuesta.status === 204){
        return null;
    }
    const cuerpo = await respuesta.json();
    if (!respuesta.ok){
        throw new Error(cuerpo.error);
    }
    return cuerpo;/* los datos q mando la api  */

}
async listar (){
    return await this.pedir(this.url);
}

}