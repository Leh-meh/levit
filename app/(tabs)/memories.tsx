import { Text, View } from "react-native";

export default function MemoriesScreen() {
  return (
    <View className="flex-1 bg-background px-6 pt-20">
      <Text className="text-white text-4xl font-bold">Memories</Text>

      <View className="bg-card rounded-3xl p-6 mt-10">
        <Text className="text-zinc-400">
          Your shared moments will appear here.
        </Text>
      </View>
    </View>
  );
}
