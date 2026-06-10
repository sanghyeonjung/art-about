import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import type { ArtBackground } from '../../types';

interface Props {
  onNext: (artBackground: ArtBackground) => void;
}

export default function Step3ArtBackground({ onNext }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{'미술을 전공했거나\n미술업계에서 일하나요?'}</Text>
      <View style={styles.row}>
        <TouchableOpacity style={styles.option} onPress={() => onNext('yes')} activeOpacity={0.7}>
          <Text style={styles.optionText}>예</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => onNext('no')} activeOpacity={0.7}>
          <Text style={styles.optionText}>아니오</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 28, fontWeight: 'bold', color: Colors.text, lineHeight: 38, marginBottom: 32 },
  row: { flexDirection: 'row', gap: 12 },
  option: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  optionText: { color: Colors.text, fontSize: 16, fontWeight: '500' },
});
