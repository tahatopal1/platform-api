import { Platform, StyleSheet, View } from "react-native";
import Title from "./components/Title";
import { PALETTE } from "./constants/constants";
import Colors from "./components/Colors";

export default function App() {
  return (
    <View style={styles.container}>
      <Title titleTxt="Colors" />
      <Colors colors={PALETTE} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e5e7eb",
    paddingHorizontal: 32,
    // paddingTop: Platform.OS === "android" ? 80 : 72,
    paddingTop: Platform.select({ android: 80, ios: 72 }),
  },
});
