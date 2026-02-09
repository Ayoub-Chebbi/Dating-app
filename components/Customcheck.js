import { FontAwesome } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CustomCheckbox({ label, checked, onToggle }) {
  return (
    <Pressable onPress={onToggle}>
      <View style={styles.row}>
        <FontAwesome
          name={checked ? "check-square" : "square-o"}
          size={22}
          color={checked ? "red" : "purple"}
        />
        <Text style={styles.text}>{label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "pink",
    padding: 10,
    borderRadius: 20,
  },
  text: {
    marginLeft: 10,
    fontSize: 14,
  },
});
