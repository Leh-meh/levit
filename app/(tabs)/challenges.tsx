import { Text, View } from "react-native";

export default function ChallengesScreen() {
  return (
    <View className="flex-1 bg-background px-6 pt-20">
      <Text className="text-white text-4xl font-bold">Challenges</Text>

      <View className="bg-card rounded-3xl p-6 mt-10">
        <Text className="text-gold text-lg">Daily Challenge</Text>

        <Text className="text-white mt-4 text-xl leading-8">
          Tell your partner your favorite thing about them today.
        </Text>
      </View>
    </View>
  );
}
