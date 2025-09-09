import { View, Text, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/styles/colors";
import { styles } from "./styles";

type Props = {
  name: string;
  type: string;
  synopsis: string
  onDetails: () => void;
};

export function Movie({ name, type, synopsis, onDetails }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.details}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.meta}>{type}</Text>
      </View>

      <TouchableOpacity onPress={onDetails}>
        <MaterialIcons name="more-horiz" size={24} color={colors.gray[300]} />
      </TouchableOpacity>
    </View>
  );
}
