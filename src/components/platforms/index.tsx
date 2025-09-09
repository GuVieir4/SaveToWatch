import { FlatList } from "react-native"
import { styles } from "./styles"
import { Streaming } from "../streaming"
import { platforms } from "@/src/utils/platforms"

type Props = {
  selected: string
  onChange: (category: string) => void
}

export function Platforms({ selected, onChange }: Props) {
  return (
    <FlatList
      data={platforms}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Streaming
          name={item.name}
          icon={item.icon}
          isSelected={item.name === selected}
          onPress={() => onChange(item.name)}
        />
      )}
      horizontal
      style={styles.container}
      contentContainerStyle={styles.container}
    />
  )
}
