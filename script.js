let personas=[
    {
    nombre: "Juan Carlos",
    edad: 45,
    altura: 1.85
    }
];

function nuevaPersona(){
    console.log("ok");

    let anios, altu, nomb;
    anios = parseInt(document.getElementById('edad').value);
    altu = parseFloat(document.getElementById('altura').value);
    nomb = String(document.getElementById('nombre').value).toUpperCase();

    let objpersona =
    {
        nombre:nomb,
        edad:anios,
        altura:altu
    }

    personas.push(objpersona);
    console.log(personas);

}

document.getElementById('btnIngresar').addEventListener('click', nuevaPersona);
document.getElementById('btnMostrar').addEventListener('click',()=>{
    console.log(personas);
    personas.forEach(per => {
        console.log(`nombre: ${per.nombre}, edad: ${per.edad}, altura: ${per.altura}`);
    });
});