import { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const IMAGE_H = Math.floor(SCREEN_H * 0.68);

// ─────────────────────────────────────────────
// 타입
// ─────────────────────────────────────────────

type Artwork = {
  id: string;
  title: string;
  artistName: string;
  medium: string;
  dimensions: string;
  description: string;
  imageUrl: string;
  likeCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
};

// ─────────────────────────────────────────────
// 목업 데이터
// ─────────────────────────────────────────────

const MOCK_ARTWORKS: Artwork[] = [
  {
    id: '1',
    title: '우유 따르는 여인',
    artistName: '요하네스 페르메이르',
    medium: 'Oil on Canvas',
    dimensions: '45.5 × 41 cm',
    description: '17세기 네덜란드 황금시대를 대표하는 걸작.',
    imageUrl: 'https://picsum.photos/seed/101/800/1000',
    likeCount: 1240,
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '2',
    title: '별이 빛나는 밤',
    artistName: '빈센트 반 고흐',
    medium: 'Oil on Canvas',
    dimensions: '73.7 × 92.1 cm',
    description: '후기 인상주의의 대표작으로 생레미드프로방스에서 그려졌다.',
    imageUrl: 'https://picsum.photos/seed/202/800/1000',
    likeCount: 3872,
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '3',
    title: '진주 귀걸이를 한 소녀',
    artistName: '요하네스 페르메이르',
    medium: 'Oil on Canvas',
    dimensions: '44.5 × 39 cm',
    description: '북유럽의 모나리자로 불리는 페르메이르의 대표작.',
    imageUrl: 'https://picsum.photos/seed/303/800/1000',
    likeCount: 2541,
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '4',
    title: '가나가와 해변의 높은 파도',
    artistName: '가쓰시카 호쿠사이',
    medium: 'Woodblock print',
    dimensions: '25.7 × 37.9 cm',
    description: '에도 시대를 대표하는 목판화로 전 세계 미술에 영향을 미쳤다.',
    imageUrl: 'https://picsum.photos/seed/404/800/1000',
    likeCount: 1876,
    isLiked: false,
    isBookmarked: false,
  },
];

// Firestore 연동 시 이 함수에 구현
async function fetchArtworks(): Promise<Artwork[]> {
  return MOCK_ARTWORKS;
}

// ─────────────────────────────────────────────
// ArtworkCard
// ─────────────────────────────────────────────

type ArtworkCardProps = {
  item: Artwork;
  onLike: (id: string) => void;
  onBookmark: (id: string) => void;
};

function ArtworkCard({ item, onLike, onBookmark }: ArtworkCardProps) {
  const insets = useSafeAreaInsets();
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const lastTapRef = useRef(0);

  const handleImagePress = () => {
    if (imageError) return;
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      onLike(item.id);
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  const handleRetry = () => {
    setImageError(false);
    setImageLoading(true);
    setRetryKey((k) => k + 1);
  };

  return (
    <View style={[styles.card, { paddingTop: insets.top }]}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.headerLogo}>ArtAbout</Text>
      </View>

      {/* 이미지 영역 (더블탭 래퍼) */}
      <TouchableOpacity activeOpacity={1} onPress={handleImagePress} style={styles.imageContainer}>
        {!imageError && (
          <Image
            key={retryKey}
            source={{ uri: item.imageUrl }}
            style={styles.image}
            resizeMode="contain"
            onLoad={() => setImageLoading(false)}
            onError={() => {
              setImageLoading(false);
              setImageError(true);
            }}
          />
        )}

        {/* 로딩 */}
        {imageLoading && !imageError && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#888888" />
          </View>
        )}

        {/* 에러 fallback */}
        {imageError && (
          <View style={styles.errorOverlay}>
            <Ionicons name="information-circle-outline" size={36} color="#AAAAAA" />
            <Text style={styles.errorText}>이미지 오류</Text>
            <TouchableOpacity style={styles.retryButton} onPress={handleRetry} activeOpacity={0.8}>
              <Text style={styles.retryText}>다시 시도</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* 우측 액션 버튼 — box-none으로 버튼 외 영역은 하단 터치로 투과 */}
        <View style={styles.actionButtons} pointerEvents="box-none">
          {/* 좋아요 */}
          <View style={styles.actionItem}>
            <TouchableOpacity
              style={styles.actionButton}
              activeOpacity={0.8}
              onPress={() => onLike(item.id)}
            >
              <Ionicons
                name={item.isLiked ? 'heart' : 'heart-outline'}
                size={28}
                color={item.isLiked ? '#FF3B30' : '#111111'}
              />
            </TouchableOpacity>
            <Text style={styles.actionCount}>{item.likeCount.toLocaleString()}</Text>
          </View>

          {/* 저장 */}
          <View style={styles.actionItem}>
            <TouchableOpacity
              style={styles.actionButton}
              activeOpacity={0.8}
              onPress={() => onBookmark(item.id)}
            >
              <Ionicons
                name={item.isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={28}
                color="#111111"
              />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>

      {/* 작품 정보 */}
      <View style={styles.infoArea}>
        <View style={styles.titleRow}>
          <Text style={styles.artworkTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <TouchableOpacity activeOpacity={0.8} onPress={() => router.push(`/artwork/${item.id}`)}>
            <Ionicons name="information-circle-outline" size={16} color="#888888" />
          </TouchableOpacity>
        </View>
        <Text style={styles.artworkMeta}>
          {item.artistName} • {item.medium}
        </Text>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────
// HomeScreen
// ─────────────────────────────────────────────

export default function HomeScreen() {
  const [artworks, setArtworks] = useState<Artwork[]>(MOCK_ARTWORKS);

  const handleLike = useCallback((id: string) => {
    setArtworks((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, isLiked: !a.isLiked, likeCount: a.isLiked ? a.likeCount - 1 : a.likeCount + 1 }
          : a
      )
    );
  }, []);

  const handleBookmark = useCallback((id: string) => {
    setArtworks((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isBookmarked: !a.isBookmarked } : a))
    );
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={artworks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ArtworkCard item={item} onLike={handleLike} onBookmark={handleBookmark} />
        )}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        getItemLayout={(_data, index) => ({
          length: SCREEN_H,
          offset: SCREEN_H * index,
          index,
        })}
      />
    </View>
  );
}

// ─────────────────────────────────────────────
// 스타일
// ─────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  card: {
    width: SCREEN_W,
    height: SCREEN_H,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  headerLogo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111111',
  },
  imageContainer: {
    width: SCREEN_W,
    height: IMAGE_H,
    backgroundColor: '#F0F0F0',
    borderWidth: 2,
    borderColor: '#111111',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F0F0',
  },
  errorOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#F0F0F0',
  },
  errorText: {
    fontSize: 14,
    color: '#888888',
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
  },
  retryText: {
    fontSize: 14,
    color: '#333333',
  },
  actionButtons: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    alignItems: 'center',
    gap: 20,
  },
  actionItem: {
    alignItems: 'center',
    gap: 4,
  },
  actionButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  actionCount: {
    fontSize: 12,
    color: '#333333',
    fontWeight: '500',
  },
  infoArea: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  artworkTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111111',
    flex: 1,
  },
  artworkMeta: {
    fontSize: 14,
    color: '#666666',
  },
});
