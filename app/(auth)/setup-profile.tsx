import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SetupProfileScreen() {
  return (
    <View className="flex-1 bg-background px-6 pt-24">
      <Text className="text-white text-4xl font-bold">Create your space</Text>

      <Text className="text-zinc-400 mt-3 text-base">
        Personalize your profile.
      </Text>

      <View className="mt-12 gap-5">
        <TextInput
          placeholder="Your name"
          placeholderTextColor="#71717A"
          className="bg-card text-white rounded-2xl px-5 py-5"
        />

        <TextInput
          placeholder="Nickname"
          placeholderTextColor="#71717A"
          className="bg-card text-white rounded-2xl px-5 py-5"
        />
      </View>

      <TouchableOpacity className="bg-violet-600 mt-10 py-5 rounded-2xl items-center">
        <Text className="text-white font-semibold text-lg">Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
