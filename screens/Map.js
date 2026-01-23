import { useCallback, useLayoutEffect, useState } from "react";
import { Alert, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import IconButton from "../components/UI/IconButton";

export default function Map({ navigation, route }) {
  const initialLocation = route.params?.initialLat
    ? { lat: route.params.initialLat, lng: route.params.initialLng }
    : undefined;

  const [selectedLocation, setSelectedLocation] = useState(initialLocation);

  const region = {
    latitude: initialLocation?.lat ?? 30.8273364,
    longitude: initialLocation?.lng ?? 73.4687569,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  };

  function selectLocationHandler(event) {
    if (initialLocation) return;
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setSelectedLocation({ lat: latitude, lng: longitude });
  }

  const savePickedLocationHandler = useCallback(() => {
    if (!selectedLocation) {
      Alert.alert("No Location Picked!", "Pick a location first.");
      return;
    }

    navigation.navigate({
      name: route.params?.returnScreen ?? "AddPlaces", // optional chaining here
      params: {
        pickedLat: selectedLocation.lat,
        pickedLng: selectedLocation.lng,
      },
      merge: true,
    });
  }, [navigation, route.params, selectedLocation]);

  useLayoutEffect(() => {
    if (initialLocation) return;
    navigation.setOptions({
      headerRight: ({ tintColor }) => (
        <IconButton
          color={tintColor}
          size={24}
          icon="save"
          onPress={savePickedLocationHandler}
        />
      ),
    });
  }, [navigation, savePickedLocationHandler, initialLocation]);

  return (
    <MapView
      style={styles.map}
      initialRegion={region}
      onPress={selectLocationHandler}
    >
      {selectedLocation && (
        <Marker
          title="Picked Location"
          coordinate={{
            latitude: selectedLocation.lat,
            longitude: selectedLocation.lng,
          }}
        />
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({ map: { flex: 1 } });
