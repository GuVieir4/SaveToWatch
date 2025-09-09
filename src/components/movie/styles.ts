import { StyleSheet } from "react-native";
import { colors } from "@/styles/colors";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    marginBottom: 5,
    backgroundColor: colors.gray[900],
    borderRadius: 12,
  },
  details: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    color: colors.gray[100],
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  meta: {
    fontSize: 14,
    color: colors.gray[300],
  },
});
