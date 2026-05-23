import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function ArtworkDetail() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text>미술품 상세: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
