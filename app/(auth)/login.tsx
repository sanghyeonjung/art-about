import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { signIn } from '../../src/services';
import { Colors } from '../../src/constants/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const valid = email.trim().length > 0 && password.length > 0;

  const handleLogin = async () => {
    if (!valid) return;
    setLoading(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
      router.replace('/(tabs)/home');
    } catch (e: any) {
      const msg =
        e.code === 'auth/user-not-found'
          ? '존재하지 않는 이메일입니다.'
          : e.code === 'auth/wrong-password'
            ? '비밀번호가 올바르지 않습니다.'
            : e.code === 'auth/invalid-credential'
              ? '이메일 또는 비밀번호가 올바르지 않습니다.'
              : '로그인에 실패했습니다. 다시 시도해 주세요.';
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.inner}>
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={styles.backBtn}
          >
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>

          <Text style={styles.title}>다시 만났네요.</Text>
          <Text style={styles.sub}>이메일과 비밀번호를 입력해 주세요</Text>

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
                onSubmitEditing={handleLogin}
                returnKeyType="done"
              />
              <TouchableOpacity onPress={() => setShowPw((v) => !v)} activeOpacity={0.7}>
                <Ionicons
                  name={showPw ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={Colors.sub}
                />
              </TouchableOpacity>
            </View>
          </View>

          {error && <Text style={styles.errorText}>{error}</Text>}

          <TouchableOpacity
            style={[styles.btn, !valid && styles.btnDim]}
            disabled={!valid || loading}
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color={Colors.text} />
            ) : (
              <Text style={styles.btnText}>로그인</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  flex: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 24, paddingTop: 8 },
  backBtn: { marginBottom: 28 },
  back: { fontSize: 24, color: Colors.text },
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
  errorText: { fontSize: 13, color: '#FF5A5A', marginBottom: 12 },
  btn: {
    backgroundColor: Colors.accent,
    borderRadius: 14,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  btnDim: { opacity: 0.4 },
  btnText: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
});
