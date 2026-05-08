async function fetchJson(url) {
    const response = await fetch(url)
    const obj = await response.json()
    return obj
}


const getChefBirthday = async (id) => {
    const recipe = await fetchJson(`https://dummyjson.com/recipes/${id}`)
    const chef = await fetchJson(`https://dummyjson.com/users/${recipe.userId}`)
    return chef.birthDate
}

(async () => {
    const birthday = await getChefBirthday(1)
    console.log('Data di nascita dello chef:', birthday)
})()