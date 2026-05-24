import { View, Text, StyleSheet } from 'react-native';

export default function BattleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>배틀</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  text: { fontSize: 16, color: '#111111' },
});
