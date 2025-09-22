import { Platform, StyleSheet, View } from "react-native";
import Title from "./components/Title";
import { ANDROID_PALETTE, IOS_PALETTE } from "./constants/constants";
import Colors from "./components/Colors";

export default function App() {
  // const colors = Platform.OS === "android" ? ANDROID_PALETTE : IOS_PALETTE;
  const colors = Platform.select({
    android: ANDROID_PALETTE,
    ios: IOS_PALETTE,
  });

  return (
    <View style={styles.container}>
      <Title titleTxt="Colors" />
      <Colors colors={colors} />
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
