import { ScrollView, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-background px-5 pt-20">
      <View className="bg-card rounded-3xl p-6 border border-white/5">
        <Text className="text-white text-3xl font-bold">8 Months Together</Text>

        <Text className="text-zinc-400 mt-2">245 days together</Text>
      </View>

      <View className="bg-card rounded-3xl p-6 mt-6">
        <Text className="text-gold text-lg font-semibold">Daily Challenge</Text>

        <Text className="text-white text-2xl leading-10 mt-4">
          Send a photo that reminds you of your favorite memory together.
        </Text>
      </View>
    </ScrollView>
  );
}
