import { View, ActivityIndicator, FlatList, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { getFirstPokemons } from "../lib/metacritic";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PokemonCard from "./PokemonCard";
import Logo from "./Logo";

export default function Main() {
  const [pokemons, setPokemons] = useState([]);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    getFirstPokemons(10).then(setPokemons);
  }, []);

  return (
    <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <Logo style={styles.logo} />
      {pokemons.length === 0 ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(pokemon) => pokemon.name}
          renderItem={({ item }) => <PokemonCard pokemon={item} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    marginBottom: 16,
  },
});
