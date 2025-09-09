import { View, Image, TouchableOpacity, FlatList, Modal, Text, Alert, Linking } from 'react-native'
import { styles } from '../styles/indexStyles'
import { MaterialIcons } from "@expo/vector-icons"
import { colors } from '@/styles/colors'
import { useState } from 'react'
import { Selection } from '@/src/components/selection'
import { Movie } from '@/src/components/movie'
import { movieStorage, MovieStorage } from "@/src/storage/movies-storage"
import { useEffect } from 'react'

export default function Index() {
    const [movie, setMovie] = useState<MovieStorage>({} as MovieStorage)
    const [movies, setMovies] = useState<MovieStorage[]>([])
    const [showModal, setShowModal] = useState(false)

    function handleDetails(selected: MovieStorage) {
        setShowModal(true)
        setMovie(selected)
    }

      useEffect(() => {
  setMovies([
    {
      id: "1",
      name: "Inception",
      synopsis: "Um ladrão que invade sonhos para roubar segredos corporativos.",
      type: "Filme",
      platform: "Netflix"
    },
    {
      id: "2",
      name: "Breaking Bad",
      synopsis: "Um professor de química vira produtor de metanfetamina.",
      type: "Série",
      platform: "Prime Video"
    }
  ])
}, [])


    return (
        <View style={styles.container} >
            <View>
                <View style={styles.headerTop}>
                    <Image source={require("@/assets/images/logo.png")} style={styles.logo} />
                    <Text style={styles.nameApp}>My List</Text>
                    <TouchableOpacity>
                        <MaterialIcons name='add' size={32} color={colors.blue[500]} />
                    </TouchableOpacity>
                </View>

                <Selection />

            </View>

                <FlatList
                    data={movies}
                    keyExtractor={(item, index) => `${item.id}-${index}`}
                    renderItem={({ item }) => (
                        <Movie name={item.name} type={item.type} synopsis={item.synopsis} onDetails={() => handleDetails(item)} />
                    )}

                    style={styles.links}
                    contentContainerStyle={styles.linksContent}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    overScrollMode='never'
                />

                <Modal transparent visible={showModal} animationType="fade">
                  <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                      <TouchableOpacity 
                        style={styles.closeButton} 
                        onPress={() => setShowModal(false)}
                      >
                        <MaterialIcons name="close" size={28} color={colors.gray[100]} />
                      </TouchableOpacity>

                      <Text style={styles.modalMovieName}>{movie.name}</Text>
                      <Text style={styles.modalMovieType}>{movie.type}</Text>

                      <Text style={styles.modalMovieDescription}>{movie.synopsis}</Text>
                    </View>
                  </View>
                </Modal>


        </View>
    )
}