import AsyncStorage from '@react-native-async-storage/async-storage'

const MOVIES_STORAGE_KEY = "movies-storage"

export type MovieStorage = {
    id: string
    name: string
    synopsis: string
    type: string
    platform: string
}

async function get(): Promise<MovieStorage[]> {
    const storage = await AsyncStorage.getItem(MOVIES_STORAGE_KEY)
    const response = storage ? JSON.parse(storage) : []

    return response
}

async function save(newMovie: MovieStorage) {
    try {
        const storage = await get()
        const updated = JSON.stringify([...storage, newMovie])

        await AsyncStorage.setItem(MOVIES_STORAGE_KEY, updated)

    } catch (error) {
        throw error
    }
}   

async function remove(id: string) {
    try {
        const storage = await get()
        const updated = storage.filter((movie) => movie.id !== id)
        await AsyncStorage.setItem(MOVIES_STORAGE_KEY, JSON.stringify(updated))
    } catch (error) {

    }
}

export const movieStorage = { get, save, remove}