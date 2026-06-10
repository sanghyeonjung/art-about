import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

interface Props {
  onNext: (email: string, password: string) => void;
}

export default function Step0Credentials({ onNext }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const mismatch = confirm.length > 0 && password !== confirm;
  const valid =
    email.trim().length > 0 && email.includes('@') && password.length >= 6 && password === confirm;

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>계정을 만들어요.</Text>
        <Text style={styles.sub}>로그인에 사용할 정보를 입력해 주세요</Text>

        <View style={styles.fields}>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.inputText}
              placeholder="이메일 입력"
              placeholderTextColor={Colors.sub}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoFocus
            />
          </View>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.inputText}
              placeholder="비밀번호 입력"
              placeholderTextColor={Colors.sub}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPw}
            />
            <TouchableOpacity onPress={() => setShowPw((v) => !v)} activeOpacity={0.7}>
              <Ionicons
                name={showPw ? 'eye-outline' : 'eye-off-outline'}
                size={20}
                color={Colors.sub}
              />
            </TouchableOpacity>
          </View>

          <View>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.inputText}
                placeholder="비밀번호 확인"
                placeholderTextColor={Colors.sub}
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry={!showConfirm}
              />
              <TouchableOpacity onPress={() => setShowConfirm((v) => !v)} activeOpacity={0.7}>
                <Ionicons
                  name={showConfirm ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={Colors.sub}
                />
              </TouchableOpacity>
            </View>
            {mismatch && <Text style={styles.errorText}>비밀번호가 일치하지 않습니다.</Text>}
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.btn, !valid && styles.btnDisabled]}
        disabled={!valid}
        onPress={() => onNext(email.trim(), password)}
        activeOpacity={0.8}
      >
        <Text style={styles.btnText}>다음</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: Colors.text, marginBottom: 8 },
  sub: { fontSize: 14, color: Colors.sub, marginBottom: 0 },
  fields: { marginTop: 40 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    height: 52,
    marginBottom: 24,
  },
  inputText: { flex: 1, fontSize: 16, color: Colors.text, backgroundColor: 'transparent' },
  errorText: { fontSize: 13, color: '#FF5A5A', marginTop: -16, marginBottom: 16 },
  btn: {
    backgroundColor: Colors.accent,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  btnDisabled: { backgroundColor: Colors.card, opacity: 0.5 },
  btnText: { color: Colors.text, fontSize: 16, fontWeight: '600' },
});
