import { COLORS } from "@/constants";
import { HeaderProps } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function Header({
  title,
  showBack,
  showSearch,
  showCart,
  showMenu,
  showLogo,
}: HeaderProps) {
  const router = useRouter();
  const { itemCount } = { itemCount: 6 };

  return (
    <View className={styles.header}>
      {/* left side */}
      <View className={styles.leftside}>
        {showBack && (
          <TouchableOpacity className="mr-3" onPress={() => router.back()}>
            <Ionicons size={24} color={COLORS.primary} name="arrow-back" />
          </TouchableOpacity>
        )}
        {showMenu && (
          <TouchableOpacity className="mr-3">
            <Ionicons size={24} color={COLORS.primary} name="menu-outline" />
          </TouchableOpacity>
        )}

        {showLogo ? (
          <View className="flex-1">
            <Image
              source={require("@/assets/logo.png")}
              style={{
                width: "100%",
                height: 24,
              }}
              resizeMode="contain"
            />
          </View>
        ) : (
          title && <Text className={styles.title}>{title}</Text>
        )}

        {!title && !showSearch && <View className="flex-1" />}
      </View>
      {/* right side */}
      <View className={styles.rightside}>
        {showSearch && (
          <TouchableOpacity>
            <Ionicons size={24} color={COLORS.primary} name="search-outline" />
          </TouchableOpacity>
        )}
        {showCart && (
          <TouchableOpacity
            onPress={() => {
              router.push("/(tab)/cart");
            }}
          >
            <View className="relative">
              <Ionicons size={24} color={COLORS.primary} name="bag-outline" />
              <View className="absolute -top-1 -right-1 bg-accent w-4 h-4 rounded-full justify-center items-center flex-1">
                <Text className="text-xs text-white">{itemCount}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = {
  header: "flex-row items-center justify-between px-4 py-3 bg-white",
  leftside: "flex-row items-center flex-1",
  title: "text-xl font-bold text-primary text-center flex-1 mr-8",
  rightside: " flex-row items-center gap-4",
};
