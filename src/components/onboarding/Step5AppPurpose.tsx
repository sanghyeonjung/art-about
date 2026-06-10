import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import type { AppPurpose } from '../../types';

interface Props {
  onNext: (appPurpose: AppPurpose) => void;
}

const OPTIONS: AppPurpose[] = ['작품을 감상하러 왔어요', '내 작품의 의미를 나누고 싶어요'];

export default function Step5AppPurpose({ onNext }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{'어떤 목적으로\n이곳에 오셨나요?'}</Text>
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
