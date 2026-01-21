import { StyleSheet, View } from "react-native";
import PlaceForm from "../components/Places/PlaceForm";

export default function AddPlace() {
  return (
    <>
      <PlaceForm />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
