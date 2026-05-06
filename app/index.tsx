import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";

export default function SplashScreen() {
  return (
    <LinearGradient
      colors={["#09090B", "#111113"]}
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View>
        <Text
          style={{
            color: "white",
            fontSize: 52,
            fontWeight: "bold",
            letterSpacing: 10,
            textAlign: "center",
          }}
        >
          LEVIT
        </Text>

        <Text
          style={{
            color: "#A1A1AA",
            marginTop: 20,
            textAlign: "center",
            letterSpacing: 3,
          }}
        >
          between two souls
        </Text>
      </View>
    </LinearGradient>
  );
}
