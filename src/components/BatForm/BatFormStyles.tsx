import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    marginTop: 0,
    marginLeft: 0,
    width: "100%",
    padding: 20,
  },
  input: {
    height: 40,
    marginBottom: 5,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    width: "90%",
    fontWeight: 600,
  },
  text: {
    textAlign: "left",
    fontSize: 25,
    marginBottom: 10,
    fontWeight: 500,
    color: "#383838ff",
  },
  multilineText: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  button: {
    marginTop: 60,
    backgroundColor: "#383838ff",
    color: "#fff",
    borderRadius: 7,
    fontSize: 28,
    textAlign: "center",
    padding: 5,
    fontWeight: "bold",
    width: "80%",
    alignSelf: "center",
  },
});
