import { StyleSheet, Text, View } from "react-native";

export default function Title({ titleTxt }) {
  return (
    <View style={styles.titleContainer}>
      <Text style={styles.titleText}>{titleTxt}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    backgroundColor: "#e5e7eb",
    justifyContent: "center",
    borderRadius: 16,
    padding: 34,
    marginBottom: 64,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    shadowOpacity: 0.2,
    elevation: 6,
  },
  titleText: {
    fontSize: 24,
    fontWeight: 600,
    textAlign: "center",
  },
});
