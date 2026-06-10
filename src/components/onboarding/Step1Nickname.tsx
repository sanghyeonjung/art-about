import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

interface Props {
  onNext: (nickname: string) => void;
}

export default function Step1Nickname({ onNext }: Props) {
  const [value, setValue] = useState('');

  const handleNext = () => {
    const trimmed = value.trim();
    if (trimmed.length < 1) return;
    onNext(trimmed);
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>당신을 만날 준비.</Text>
        <Text style={styles.sub}>어떻게 불러드릴까요?</Text>
        <TextInput
          style={styles.input}
          placeholder="닉네임 입력"
          placeholderTextColor={Colors.sub}
          value={value}
          onChangeText={setValue}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={handleNext}
        />
      </View>
      <TouchableOpacity
        style={[styles.btn, value.trim().length < 1 && styles.btnDisabled]}
        disabled={value.trim().length < 1}
        onPress={handleNext}
        activeOpacity={0.8}
      >
        <Text style={styles.btnText}>다음</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: Colors.text, marginBottom: 8 },
  sub: { fontSize: 16, color: Colors.sub, marginBottom: 36 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.sub,
    fontSize: 18,
    color: Colors.text,
    paddingVertical: 12,
    backgroundColor: 'transparent',
  },
  btn: {
    backgroundColor: Colors.accent,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  btnDisabled: { backgroundColor: Colors.card, opacity: 0.5 },
  btnText: { color: Colors.text, fontSize: 16, fontWeight: '600' },
});
