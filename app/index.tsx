import { StyleSheet, View } from "react-native";
import AllCharacteristics from "../components/characteristics/AllCharacteristics";
export default function Home() {
  return (
    <View style={styles.container}>
      <AllCharacteristics />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    marginTop: 10,
    fontSize: 16,
  },
});
