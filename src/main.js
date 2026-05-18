import './style.css'

document.querySelector('#app').innerHTML = `

<h1 class="titulo">RETO POKEMON</h1>

<div class="buscador">

    <input type="text" id="pokemonInput" placeholder="Buscar Pokémon">

    <button id="buscarBtn">Buscar</button>


</div>

<div id="loader" class="loader"></div>
<p class="sugerencias">

Pikachu • Charizard  • Squirtle • Snorlax • Mew • Gengar • Dragonite • Lucario

</p>

<div id="contenedor" class="contenedor"></div>

`

const contenedor = document.getElementById("contenedor")
const loader = document.getElementById("loader")

document
.getElementById("buscarBtn")
.addEventListener("click", buscarPokemon)


async function obtenerPokemon(nombre){

    loader.style.display = "block"

    try{
        await new Promise(resolve => setTimeout(resolve, 1500))
        const respuesta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${nombre}`
        )

        const data = await respuesta.json()

        mostrarPokemon(data)

    }catch(error){

        contenedor.innerHTML = `
            <h2 class="error">Pokémon no encontrado</h2>
        `
    }

    loader.style.display = "none"
}

function mostrarPokemon(data){

    const tipos = data.types
    .map(tipo => tipo.type.name)
    .join(", ")

    const tarjeta = document.createElement("div")
    const sonido = new Audio(
    "https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/"
    + data.id +
    ".ogg"
  )

    tarjeta.classList.add("tarjeta")

    tarjeta.innerHTML = `

        <img src="${data.sprites.other['official-artwork'].front_default}">

        <h2>${data.name.toUpperCase()}</h2>

        <p><strong>Tipo:</strong> ${tipos}</p>

        <p><strong>Peso:</strong> ${data.weight / 10} kg</p>

        <p><strong>Altura:</strong> ${data.height / 10} m</p>

        <p><strong>Experiencia:</strong> ${data.base_experience}</p>

    `

    contenedor.innerHTML = ""

    contenedor.appendChild(tarjeta)
    const imagen = tarjeta.querySelector("img")

    imagen.addEventListener("mouseenter", () => {

      sonido.currentTime = 0

      sonido.play()

  })

}

function buscarPokemon(){

    const nombre = document
    .getElementById("pokemonInput")
    .value
    .toLowerCase()

    obtenerPokemon(nombre)
}
