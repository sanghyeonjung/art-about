import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import type { AgeGroup } from '../../types';

interface Props {
  onNext: (ageGroup: AgeGroup) => void;
}

const OPTIONS: AgeGroup[] = ['10대', '20대', '30대', '40대+'];

export default function Step2AgeGroup({ onNext }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>몇 살이세요?</Text>
      <View style={styles.grid}>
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
  title: { fontSize: 28, fontWeight: 'bold', color: Colors.text, marginBottom: 32 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  option: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: '47%',
  },
  optionText: { color: Colors.text, fontSize: 16, fontWeight: '500' },
});
