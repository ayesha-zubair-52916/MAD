

import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { globalStyles } from "../styling/globalStyles";

export default function MoviesScreen() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://reactnative.dev/movies.json")
      .then(res => res.json())
      .then(data => {
        setMovies(data.movies);
        setLoading(false);
      });
  }, []);

  if (loading) return <ActivityIndicator style={{ marginTop: 50 }} />;

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Movies</Text>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={globalStyles.card}>
            <Text style={{ fontWeight: "600" }}>{item.title}</Text>
            <Text style={{ color: "#6B7280" }}>{item.releaseYear}</Text>
          </View>
        )}
      />
    </View>
  );
}