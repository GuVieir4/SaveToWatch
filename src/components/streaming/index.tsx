import { Text, Pressable, PressableProps, View } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import { colors } from "@/styles/colors"
import { styles } from "./styles"

type Props = PressableProps & {
  name: string
  icon: keyof typeof MaterialIcons.glyphMap
  isSelected: boolean
}

export function Streaming({ name, icon, isSelected, ...rest }: Props) {
  const color = isSelected ? colors.blue[500] : colors.gray[300]

  return (
    <Pressable style={styles.container} {...rest}>
      <MaterialIcons name={icon} size={28} color={color} />

      <Text style={[styles.name, { color }]}>{name}</Text>

      {isSelected && <View style={styles.underline} />}
    </Pressable>
  )
}
