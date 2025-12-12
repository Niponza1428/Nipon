import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { products } from './../data/items';

const MainPage = ({ navigation }: any) => {
  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">

        {/* Title */}
        <Text className="text-4xl font-extrabold text-gray-900 mb-1 tracking-tight">
          ร้านค้า
        </Text>
        <Text className="text-lg text-gray-500 mb-6">
          เลือกดูสินค้าที่คุณสนใจ
        </Text>

        {/* Banner */}
        <View className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 rounded-3xl p-6 mb-8 shadow-lg">
          <Text className="text-white font-bold text-xl mb-1">
             สินค้าแนะนำวันนี้
          </Text>
          <Text className="text-white/90 text-sm">
            โปรโมชั่นพิเศษเฉพาะวันนี้เท่านั้น
          </Text>
        </View>

        {/* Grid container */}
        <View className="flex-row flex-wrap justify-between">
          {products.map((p) => (
            <TouchableOpacity
              key={p.id}
              className="w-[48%] bg-white rounded-2xl mb-5 shadow-md border border-gray-100 overflow-hidden"
              onPress={() => navigation.navigate('Detail', { product: p })}
            >
              {/* Image */}
              <View className="h-40 rounded-t-2xl overflow-hidden bg-gray-100">
                <Image
                  source={{ uri: p.image }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>

              {/* Info */}
              <View className="p-4">

                {/* Category */}
                <Text className="text-xs text-purple-500 font-bold uppercase tracking-wide mb-1">
                </Text>

                {/* Name */}
                <Text className="text-base text-gray-900 font-semibold mb-1">
                  {p.name}
                </Text>

                {/* Price */}
                <Text className="text-lg text-pink-500 font-extrabold mb-2">
                  {p.price}
                </Text>

                {/* Stock */}
                <View className="bg-green-100 rounded-full px-3 py-1 self-start">
                  <Text className="text-xs text-green-700 font-semibold">
                    คงเหลือ
                  </Text>o
                </View>

              </View>
            </TouchableOpacity>
          ))}
        </View>

      </View>
    </ScrollView>
  );
}

export default MainPage;
