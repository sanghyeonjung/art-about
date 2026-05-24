import { View, Text, StyleSheet } from 'react-native';

export default function ArtIssueScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Art Issue</Text>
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
