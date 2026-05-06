import { Text, View } from "react-native";

export default function LettersScreen() {
  return (
    <View className="flex-1 bg-background px-6 pt-20">
      <Text className="text-white text-4xl font-bold">Open When...</Text>

      <View className="bg-card rounded-3xl p-6 mt-10">
        <Text className="text-gold text-lg">Open when you miss me</Text>

        <Text className="text-zinc-400 mt-3">
          A letter waiting for the right moment.
        </Text>
      </View>
    </View>
  );
}
