import { StyleSheet, Text, View } from "react-native";
import Footer from "../header-footer/Footer";
import Header from "../header-footer/Header";
import ListProfiles from "./ListProfile";
export default function AllProfilesMain() {
  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.title}> All Profiles Ready to Start!</Text>
      <ListProfiles />
      <Footer />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    marginTop: 10,
    fontSize: 16,
  },
});
