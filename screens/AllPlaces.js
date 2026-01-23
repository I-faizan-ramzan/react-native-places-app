import { StyleSheet } from "react-native";
import PlacesList from "../components/Places/PlacesList";
import { useEffect, useState } from "react";
import { useIsFocused } from "@react-navigation/native";
import { fetchPlaces } from "../utill/database";

export default function AllPlaces({ route }) {
  const [loadedPlaces, setLoadedPlaces] = useState([]);
  const isFocused = useIsFocused();
  useEffect(() => {
    async function loadedPlaces() {
      const places = await fetchPlaces();
      setLoadedPlaces(places);
    }
    if (isFocused) {
      loadedPlaces();
      // setLoadedPlaces((curPlaces) => {
      //   const exists = curPlaces.find((p) => p.id === route.params.place.id);
      //   if (exists) return curPlaces;
      //   return [...curPlaces, route.params.place];
      // });
    }
  }, [isFocused]);

  return <PlacesList places={loadedPlaces} />;
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
});
