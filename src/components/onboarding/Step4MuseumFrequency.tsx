import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import type { MuseumFrequency } from '../../types';

interface Props {
  onNext: (museumFrequency: MuseumFrequency) => void;
}

const OPTIONS: MuseumFrequency[] = ['거의 안 감', '1~2번', '3번 이상'];

export default function Step4MuseumFrequency({ onNext }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{'1년에 전시나 미술관을\n몇 번 가나요?'}</Text>
      <View style={styles.col}>
        {OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={styles.option}
            onPress={() => onNext(opt)}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 28, fontWeight: 'bold', color: Colors.text, lineHeight: 38, marginBottom: 32 },
  col: { gap: 12 },
  option: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  optionText: { color: Colors.text, fontSize: 16, fontWeight: '500' },
});
