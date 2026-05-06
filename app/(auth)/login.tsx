import { LinearGradient } from "expo-linear-gradient";
import { Text, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  return (
    <LinearGradient
      colors={["#09090B", "#18181B"]}
      className="flex-1 justify-center px-6"
    >
      <View className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <Text className="text-white text-5xl font-bold tracking-[8px]">
          LEVIT
        </Text>

        <Text className="text-zinc-400 mt-4 text-base leading-7">
          Your private emotional space.
        </Text>

        <TouchableOpacity className="bg-violet-600 mt-10 py-4 rounded-2xl items-center">
          <Text className="text-white text-lg font-semibold">
            Continue with Google
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}
