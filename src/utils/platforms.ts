import { MaterialIcons } from "@expo/vector-icons"

type Streaming = {
    id: string
    name: string
    icon: keyof typeof MaterialIcons.glyphMap
}


export const platforms: Streaming[] = [
    {id: "1", name: "Filmes", icon: "local-movies"},
    {id: "2", name: "Séries", icon: "tv"},
    {id: "3", name: "Animes", icon: "face"}
]   