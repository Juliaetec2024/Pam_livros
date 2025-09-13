import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFB347",
    textAlign: "center",
    marginBottom: 20,
  },

  item: {
    width: "90%",
    alignSelf: "center",
    backgroundColor: "rgba(255, 243, 204, 0.95)",
    padding: 20,
    marginBottom: 15,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "space-between", 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    minHeight: 250,
  },

  bookTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#FF8C42",
    textAlign: "center",
  },

  bookAuthor: {
    fontSize: 16,
    color: "#AA7F39",
    marginBottom: 5,
    textAlign: "center",
  },

  bookPrice: {
    fontSize: 16,
    color: "#8C5E2C",
    marginBottom: 12,
    textAlign: "center",
  },

  customButton: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonVerMais: {
    backgroundColor: "#FFB347",
  },

  buttonVisualizar: {
    backgroundColor: "#FF8C42",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },

  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    width: "85%",
    backgroundColor: "rgba(255, 253, 231, 0.98)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    maxHeight: "85%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFB347",
    textAlign: "center",
    marginBottom: 10,
  },

  modalText: {
    fontSize: 16,
    color: "#8C5E2C",
    textAlign: "justify",
  },

  modalImage: {
    width: 200,
    height: 300,
    borderRadius: 10,
    marginVertical: 10,
  },
});

export default styles;
