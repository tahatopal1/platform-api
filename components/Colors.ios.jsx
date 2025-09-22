import { StyleSheet, Text, View } from "react-native";

export default function Colors({ colors }) {
  return (
    <View style={styles.colorsContainer}>
      {colors.map(({ color, isLight }, index) => (
        <ColorItem color={color} key={index} isLight={isLight} />
      ))}
    </View>
  );
}

function ColorItem({ color, isLight }) {
  return (
    <View style={[styles.colorItem, { backgroundColor: color }]}>
      <Text
        style={[styles.colorItemText, { color: isLight ? "#000" : "#fff" }]}
      >
        {color}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  colorsContainer: {
    gap: 20,
  },
  colorItem: {
    padding: 32,
    borderRadius: 20,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    shadowOpacity: 0.2,
    elevation: 6,
  },
  colorItemText: {
    fontSize: 24,
    fontWeight: 600,
    textAlign: "center",
  },
});
