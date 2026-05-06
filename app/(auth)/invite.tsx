import { Text, TouchableOpacity, View } from "react-native";

export default function InviteScreen() {
  return (
    <View className="flex-1 bg-background px-6 justify-center">
      <View className="bg-card rounded-3xl p-8 border border-white/5">
        <Text className="text-white text-4xl font-bold leading-tight">
          Share your private space
        </Text>

        <Text className="text-zinc-400 mt-5 text-base leading-7">
          Invite someone special to connect with you.
        </Text>

        <TouchableOpacity className="bg-violet-600 mt-10 py-5 rounded-2xl items-center">
          <Text className="text-white font-semibold text-lg">
            Invite Partner
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
