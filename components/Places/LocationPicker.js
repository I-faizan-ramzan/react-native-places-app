import {
  StyleSheet,
  View,
  Alert,
  Image,
  Text,
  ActivityIndicator,
  Linking,
} from "react-native";
import OutlinedButton from "../UI/OutlinedButton";
import { Colors } from "../../constants/colors";
import {
  getCurrentPositionAsync,
  useForegroundPermissions,
  PermissionStatus,
} from "expo-location";
import { useEffect, useState } from "react";
import { getAddress, getMapPreview } from "../../utill/location";
import {
  useIsFocused,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

export default function LocationPicker({ onPickLocation }) {
  const navigation = useNavigation();
  const route = useRoute();
  const isFocused = useIsFocused();

  const [pickedLocation, setPickedLocation] = useState();
  const [locationPermissionInformation, requestPermission] =
    useForegroundPermissions();
  const [isLoading, setIsLoading] = useState(false);

  // Fetch address whenever a new location is picked
  useEffect(() => {
    async function fetchAddress() {
      if (!pickedLocation) return;

      setIsLoading(true);
      try {
        const address = await getAddress(
          pickedLocation.lat,
          pickedLocation.lng,
        );
        onPickLocation({ ...pickedLocation, address });
      } catch (error) {
        console.log("Error fetching address:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchAddress();
  }, [pickedLocation]);

  // Update picked location if coming back from Map screen
  useEffect(() => {
    if (isFocused && route.params) {
      const mapPickedLocation = {
        lat: route.params.pickedLat,
        lng: route.params.pickedLng,
      };
      setPickedLocation(mapPickedLocation);
    }
  }, [route, isFocused]);

  // Verify location permissions
  async function verifyPermission() {
    if (!locationPermissionInformation) return false;

    if (
      locationPermissionInformation.status === PermissionStatus.UNDETERMINED
    ) {
      const permissionResponse = await requestPermission();
      return permissionResponse.granted;
    }

    if (locationPermissionInformation.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Insufficient Permissions!",
        "You need to grant location permissions to use this feature.",
        [
          { text: "Cancel" },
          {
            text: "Open Settings",
            onPress: () => Linking.openSettings(),
          },
        ],
      );
      return false;
    }

    return true;
  }

  // Get current device location
  async function getLocationHandler() {
    const hasPermission = await verifyPermission();
    if (!hasPermission) return;

    try {
      const location = await getCurrentPositionAsync({ accuracy: 5 });
      setPickedLocation({
        lat: location.coords.latitude,
        lng: location.coords.longitude,
      });
    } catch (error) {
      Alert.alert("Could not fetch location", "Please try again later.");
    }
  }

  // Navigate to Map screen
  function pickOnMapHandler() {
    navigation.navigate("Map");
  }

  // Render location preview
  let locationPreview = <Text>No Location picked yet.</Text>;
  if (isLoading) {
    locationPreview = (
      <ActivityIndicator size="large" color={Colors.primary500} />
    );
  } else if (pickedLocation) {
    locationPreview = (
      <Image
        style={styles.mapPreviewImage}
        resizeMode="cover"
        source={{ uri: getMapPreview(pickedLocation.lat, pickedLocation.lng) }}
        onError={(e) => console.log("Map preview error:", e.nativeEvent)}
      />
    );
  }

  return (
    <View>
      <View style={styles.mapPreview}>{locationPreview}</View>
      <View style={styles.actions}>
        <OutlinedButton icon="location" onPress={getLocationHandler}>
          Locate User
        </OutlinedButton>
        <OutlinedButton icon="map" onPress={pickOnMapHandler}>
          Pick on Map
        </OutlinedButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapPreview: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
    borderRadius: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  mapPreviewImage: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
    overflow: "hidden",
  },
});
