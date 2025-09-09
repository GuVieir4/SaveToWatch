import { StyleSheet } from "react-native"
import { colors } from "@/styles/colors"

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 12,
  },
  name: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: "500",
  },
  underline: {
    marginTop: 4,
    height: 2,
    width: "80%",
    borderRadius: 2,
    backgroundColor: colors.gray[100],
  },
})
