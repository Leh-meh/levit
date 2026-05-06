import { Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-background px-6 pt-20">
      <Text className="text-white text-4xl font-bold">Profile</Text>

      <View className="bg-card rounded-3xl p-6 mt-10">
        <Text className="text-white text-2xl font-semibold">Letícia</Text>

        <Text className="text-zinc-400 mt-2">Connected with Vitor</Text>
      </View>
    </View>
  );
}
