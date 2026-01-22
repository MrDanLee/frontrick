const charactersContainer = document.getElementById('charactersContainer')
const searchButton = document.getElementById('searchBtn')
const searchInput = document.getElementById('searchInput')
const API_URL = "http://localhost:3000/characters"

searchButton.addEventListener('click', async () => {
  const searchValue = searchInput.value.trim()
  if (searchValue) {
    const characters = await fetchCharactersByName(searchValue)
    renderCharacters(characters)
  }
})

const fetchAllCharacters = async () => {
  try {
    const response = await fetch(`${API_URL}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.log(error)
  }
}

const fetchCharactersByName = async (name) => {
  try {
    const response = await fetch(`${API_URL}/${name}`)
    const data = await response.json()
    if(data.error) {
      return []
    }
    return data
  } catch (error) {
    console.log(error)
    return []
  }
}

const renderCharacters = (characters) => {
  if (!characters || characters.length === 0) {
    charactersContainer.innerHTML = "<p>No se ha encontrado el personaje</p>"
  } 
  const result = characters.map(character => {
    const template = `
      <li>
        <h2>Name: ${character.name}</h2>
        <img src="${character.image}" alt="${character.name}">
      </li>
    `
    return template
  }).join("")
  charactersContainer.innerHTML = result
}

const loadAllCharacters = async () => {
  const characters = await fetchAllCharacters()
  renderCharacters(characters)
}
loadAllCharacters()