import {
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";

export default function PokemonCard ({pokemon}) {
  return (
    <View key={pokemon.name} style={styles.card}>
      <Text style={styles.title}>{pokemon.name}</Text>
      <Image source={{ uri: pokemon.sprite }} style={styles.image} />
    </View>
  )
} 

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  title: {
    color: "#fff",
  },
  image: {
    width: 96,
    height: 96,
  },
});
