const BASE_URL = 'http://localhost:3000/api/tasks'

export const getTasks = async () => {
    const res = await fetch(BASE_URL)
    return await res.json()
}

export const addTask = async (title) => {
    const res = await fetch(BASE_URL, {
        method : "POST",
        headers : { "Content-Type" : "application/json"},
        body : JSON.stringify({title})
    })
    return await res.json()
}

export const deleteTask = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, { method : "DELETE"})
    return await res.json()
}