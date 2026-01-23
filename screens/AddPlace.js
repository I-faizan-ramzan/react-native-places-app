import PlaceForm from "../components/Places/PlaceForm";
import { insertPlace } from "../utill/database";

export default function AddPlace({ navigation }) {
  async function createPlaceHandler(place) {
    try {
      const newId = await insertPlace(place);
      console.log("Inserted place with id:", newId);
      navigation.navigate("AllPlaces"); // back to list
    } catch (err) {
      console.error("Failed to insert place:", err);
    }
  }

  return <PlaceForm onCreatePlace={createPlaceHandler} />;
}
