import { View, ScrollView, Text, StyleSheet, Image } from "react-native";
import OutlinedButton from "../components/UI/OutlinedButton";
import { Colors } from "../constants/colors";
import { useEffect, useState } from "react";
import { deletePlace, fetchPlaceDetails } from "../utill/database";
import IconButton from "../components/UI/IconButton";

export default function PlaceDetails({ route, navigation }) {
  const [fetchedPlace, setFetchedPlace] = useState(null);

  const selectedPlaceId = route.params.placeId;

  function showOnMapHandler() {
    navigation.navigate("Map", {
      initialLat: fetchedPlace.location.lat,
      initialLng: fetchedPlace.location.lng,
    });
  }
  async function onDeleteHandler() {
    try {
      await deletePlace(selectedPlaceId);
      navigation.goBack(); // go back to list after deletion
    } catch (err) {
      console.error("Failed to delete place:", err);
    }
  }

  useEffect(() => {
    async function loadPlaceData() {
      const place = await fetchPlaceDetails(selectedPlaceId);

      console.log("Fetched place details:", place);

      setFetchedPlace(place);

      navigation.setOptions({
        title: place.title,
        headerRight: () => (
          <IconButton
            color={"red"}
            size={24}
            icon={"trash"}
            onPress={onDeleteHandler}
          />
        ),
      });
    }

    loadPlaceData();
  }, [selectedPlaceId, navigation]);

  if (!fetchedPlace) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading Place Data...</Text>
      </View>
    );
  }

  return (
    <ScrollView>
      <Image style={styles.image} source={{ uri: fetchedPlace.imageUri }} />

      <View style={styles.locationContainer}>
        <View style={styles.addressContainer}>
          <Text style={styles.address}>{fetchedPlace.address}</Text>
        </View>

        <OutlinedButton icon={"map"} onPress={showOnMapHandler}>
          View on Map
        </OutlinedButton>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: {
    height: "35%",
    minHeight: 300,
    width: "100%",
  },
  locationContainer: {
    justifyContent: "center",
    alignItems: "center",
  },

  addressContainer: {
    padding: 20,
  },
  address: {
    color: Colors.primary500,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
