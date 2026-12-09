import { dummyProducts } from "@/assets/assets";
import Banner from "@/components/Banner";
import CategoryItem from "@/components/CategoryItem";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES } from "@/constants";
import { Product } from "@/constants/types";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  ScrollViewInstance,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type CATEGORIES_TYPE = (typeof CATEGORIES)[number];
export default function Home() {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const categories: CATEGORIES_TYPE[] = [
    { id: -111, name: "All", icon: "grid" },
    ...CATEGORIES,
  ];

  const fetchProducts = async () => {
    setProducts(dummyProducts);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <SafeAreaView className={styles.view} edges={["top"]}>
      <Header showMenu showCart showLogo />

      <ScrollView
        ref={scrollRef}
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6">
          <Banner />
        </View>

        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-xl font-bold text-primary">Categories</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((cat: CATEGORIES_TYPE) => (
              <CategoryItem
                key={cat.id}
                item={cat}
                isSelected={false}
                onPress={() => {
                  router.push({
                    pathname: "/shop",
                    params: {
                      categories: cat.id === -111 ? "" : cat.name,
                    },
                  });
                }}
              />
            ))}
          </ScrollView>
        </View>

        <View className="mb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-xl font-bold text-primary">Popular</Text>
            <TouchableOpacity onPress={() => router.push("/shop")}>
              <Text className="text-secondary text-sm">See all</Text>
            </TouchableOpacity>
          </View>
          {loading ? (
            <ActivityIndicator size="large" />
          ) : (
            <View className="flex-row flex-wrap justify-between">
              {products.slice(0, 4).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </View>
          )}
        </View>
        <View className="bg-gray-100 p-6 rounded-2xl mb-20 items-center">
          <Text className="text-2xl font-bold text-primary mb-2 text-center">
            Join the Revolution
          </Text>
          <Text className="text-secondary text-center mb-4">
            Subscribe to our newsletter and get 10% off your first purchase
          </Text>
          <TouchableOpacity className="bg-primary w-4/5 py-3 rounded-full items-center">
            <Text className="text-white font-medium text-base">
              Subscribe Now
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = {
  view: "flex h-full",
};
