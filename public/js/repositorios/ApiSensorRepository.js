class ApiSensorRepository extends SensorRepository 
{
constructor (){
    super();
    this.url= "/api/sensores";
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
async añadir (sensor_nuevo){
    const opciones = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({tipo: sensor_nuevo.tipo, estado:sensor_nuevo.estado})
    };
    return await this.pedir(this.url, opciones);
}
async editar(sensor_editar ){
    const opciones = {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({tipo: sensor_editar.tipo, estado: sensor_editar.estado})
    };
 return await this.pedir(`${this.url}/${sensor_editar.id}`,opciones);
}


async eliminar(id){
    await this.pedir(`${this.url}/${id}`, {method: "DELETE"});

}
}