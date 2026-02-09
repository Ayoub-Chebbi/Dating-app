import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
export default function User({
  firstName,
  lastName,
  pictureUser,
  cellPhone,
  countryUser,
  ageUser,
}) {
  return (
    <View style={styles.card}>
      {/* User Name */}
      <Text style={styles.title}>
        {firstName} {lastName}
      </Text>
      <View style={styles.content}>
        {/* Profile Image */}
        <Image source={{ uri: pictureUser }} style={styles.image} />
        {/* User Info */}
        <View style={styles.info}>
          <Text style={styles.label}>
            Phone: <Text style={styles.value}>{cellPhone}</Text>
          </Text>
          <Text style={styles.label}>
            Country: <Text style={styles.value}>{countryUser}</Text>
          </Text>
          <Text style={styles.label}>
            Age: <Text style={styles.value}>{ageUser}</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginVertical: 10,
    marginHorizontal: 12,
    elevation: 5,
  },
  title: {
    textAlign: "center",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 10,
  },
  content: {
    flexDirection: "row",
  },
  image: {
    width: 90,
    height: 100,
    borderRadius: 50,
    marginRight: 12,
  },
  info: {
    justifyContent: "center",
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 6,
  },
  value: {
    fontWeight: "500",
  },
});
