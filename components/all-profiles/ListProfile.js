import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import uuid from "react-native-uuid";
import User from "../User";
export default function ListProfiles() {
  const [state, setData] = useState([]);
  const url = "https://randomuser.me/api/?results=100";
  useEffect(() => {
    axios
      .get(url)
      .then((res) => {
        // console.log(res.data.results);
        setData(res.data.results);
      })
      .catch((err) => {
        // console.log("Error" + err);
        throw new Error("Error setting up the request");
      });
  }, []);
  return (
    <View>
      {state.length === 0 ? (
        <Text>loading...</Text>
      ) : (
        <View style={styles.container}>
          <FlatList
            keyExtractor={(item) => uuid.v4()}
            data={state}
            renderItem={({ item }) => (
              <User
                cellPhone={item.cell}
                ageUser={item.dob.age}
                countryUser={item.state}
                firstName={item.name.first}
                lastName={item.name.last}
                pictureUser={item.picture.medium}
              />
            )}
            style={{ marginTop: 30 }}
          />
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
});
