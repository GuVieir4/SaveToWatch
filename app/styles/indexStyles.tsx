import { StyleSheet } from 'react-native'
import { colors } from '@/styles/colors'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 62,
  },
  title: {
    color: colors.blue[500],
    fontSize: 22,
  },
  headerTop: {
    paddingHorizontal: 24,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    height: 32,
    width: 38,
  },
  nameApp: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.gray[100],
  },
  links: {
    borderTopWidth: 0,
    borderTopColor: colors.gray[700],
  },
  linksContent: {
    gap: 0,
    padding: 0,
    paddingBottom: 0,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBox: {
    backgroundColor: colors.gray[700],
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: "35%",
    maxHeight: "80%",
  },
  closeButton: {
    position: "absolute",
    right: 16,
    top: 16,
    zIndex: 10,
  },
  modalMovieName: {
    color: colors.gray[100],
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  modalMovieType: {
    color: colors.blue[500],
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 16,
    marginTop: 5,
  },
  modalMovieDescription: {
    color: colors.gray[300],
    fontSize: 15,
    lineHeight: 22,
    marginTop: 5,
  },
})
