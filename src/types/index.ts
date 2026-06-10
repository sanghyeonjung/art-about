export type AgeGroup = '10대' | '20대' | '30대' | '40대+';
export type ArtBackground = 'yes' | 'no';
export type MuseumFrequency = '거의 안 감' | '1~2번' | '3번 이상';
export type AppPurpose = '작품을 감상하러 왔어요' | '내 작품의 의미를 나누고 싶어요';

export interface OnboardingData {
  nickname: string;
  ageGroup: AgeGroup;
  artBackground: ArtBackground;
  museumFrequency: MuseumFrequency;
  appPurpose: AppPurpose;
}
