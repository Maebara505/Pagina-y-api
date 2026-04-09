const buscarBoton = document.getElementById("buscarBoton");
const buscarInput = document.getElementById("searchInput");
const resultadosDiv = document.getElementById("resultados");

buscarBoton.addEventListener("click", async () => {
    const pokemonName = buscarInput.value.trim().toLowerCase();

    if (!pokemonName) {
        alert("Por favor, escribe un nombre.    ");
        return;
    } 
    resultadosDiv.innerHTML = `<p>Buscando información de ${pokemonName}...</p>`;
    
    try {
    
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if (!response.ok) {
            throw new Error("Pokemon no encontrado");
        }
    
        const pokemonData = await response.json();
    
        renderPokemon(pokemonData);
    } catch (error) {
        resultadosDiv.innerHTML = `<p>${error.message}</p>`;
    }
});
// Función para pintar los datos en pantalla
function renderPokemon(pokemon) {
    resultadosDiv.innerHTML = `
        <div style="background: #e2bbbb; padding: 15px; border-radius: 10px; display: inline-block;">
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" style="width: 150px;">
            <h3>Nombre: ${pokemon.name.toUpperCase()}</h3>
            <p>ID: #00${pokemon.id}</p>
            <p>Tipo: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
        </div>
    `;
}