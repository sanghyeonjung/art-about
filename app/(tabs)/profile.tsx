import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/colors';

const ARTWORKS = [
  {
    id: '1',
    title: '여름의 들판',
    artist: '한지욱',
    imageUrl: 'https://picsum.photos/seed/101/200/200',
  },
  {
    id: '2',
    title: '물 위의 오후',
    artist: '박서형',
    imageUrl: 'https://picsum.photos/seed/202/200/200',
  },
  {
    id: '3',
    title: '해질 무렵의 마을',
    artist: '김도아',
    imageUrl: 'https://picsum.photos/seed/303/200/200',
  },
];

type EmptySectionProps = { label: string; count: number; emptyText: string };

function EmptySection({ label, count, emptyText }: EmptySectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionLabelRow}>
        <Text style={styles.sectionLabel}>{label}</Text>
        <Text style={styles.sectionCount}> {count}</Text>
      </View>
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>{emptyText}</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 24 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>마이</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.8}>
            <Ionicons name="arrow-up-outline" size={14} color={Colors.text} />
            <Text style={styles.uploadBtnText}> 작품 올리기</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pushBtn} activeOpacity={0.8}>
            <Text style={styles.pushBtnText}>데일리 푸시 받기 (테스트)</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 섹션 1 — 작품 이미지 설정 */}
      <View style={[styles.section, { marginTop: 28 }]}>
        <Text style={[styles.sectionLabel, { marginBottom: 12 }]}>작품 이미지 설정</Text>
        <View style={styles.artworkList}>
          {ARTWORKS.map((item) => (
            <View key={item.id} style={styles.artworkItem}>
              <Image source={{ uri: item.imageUrl }} style={styles.thumbnail} />
              <View style={styles.artworkInfo}>
                <Text style={styles.artworkTitle}>{item.title}</Text>
                <Text style={styles.artworkArtist}>{item.artist}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <EmptySection label="저장한 작품" count={0} emptyText="저장한 작품이 없습니다." />
      <EmptySection label="팔로우한 작가" count={0} emptyText="팔로우한 작가가 없습니다." />
      <EmptySection
        label="알림 신청한 오브제"
        count={0}
        emptyText="알림 신청한 오브제가 없습니다."
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  content: { paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.text },
  headerButtons: { flexDirection: 'row', gap: 8 },
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  uploadBtnText: { fontSize: 13, color: Colors.text },
  pushBtn: {
    borderWidth: 1,
    borderColor: Colors.accent,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  pushBtnText: { fontSize: 13, color: Colors.accent },
  section: { marginTop: 24 },
  sectionLabelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionLabel: { fontSize: 13, color: Colors.accent },
  sectionCount: { fontSize: 13, color: Colors.text },
  artworkList: { gap: 8 },
  artworkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
  },
  thumbnail: { width: 60, height: 60, borderRadius: 8 },
  artworkInfo: { marginLeft: 12 },
  artworkTitle: { fontSize: 15, fontWeight: 'bold', color: Colors.text },
  artworkArtist: { fontSize: 13, color: Colors.sub, marginTop: 4 },
  emptyBox: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: { fontSize: 14, color: Colors.sub },
});
