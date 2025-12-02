import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { place = 'Unknown', rating = 'No rating' } = route.params || {};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to {place}</Text>
      <Text>Rating: {rating} ⭐</Text>

      {rating === 5 ? (
  <Text style={{ marginTop: 8 }}>Top pick!</Text>
) : rating === 4 ? (
  <Text style={{ marginTop: 8 }}>Recommended</Text>
) : (
  <Text style={{ marginTop: 8 }}>Consider visiting</Text>
)}

      <View style={{ height: 20 }} />
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { fontSize: 22, marginBottom: 8 },
});
