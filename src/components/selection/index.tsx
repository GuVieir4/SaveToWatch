import { View } from "react-native";
import { Platforms } from "../platforms";
import { styles } from "./styles";
import { useState } from "react";
import { platforms } from "@/src/utils/platforms";

export function Selection() {
    const [streaming, setStreaming] = useState(platforms[0].name)

    return (
        <View style={styles.selection}>
            <Platforms onChange={setStreaming} selected={streaming} />
        </View>
    )
}