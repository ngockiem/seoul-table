import heroKoreanBbq from '@/src/assets/images/hero_korean_bbq_1796984886417.jpg';
import storyKitchenHeritage from '@/src/assets/images/story_kitchen_heritage_1796984887522.jpg';
import signatureHanwooGalbi from '@/src/assets/images/signature_hanwoo_galbi_1796984886446.jpg';
import signatureBibimbapPot from '@/src/assets/images/signature_bibimbap_pot_1796984887843.jpg';
import diningHallHanok from '@/src/assets/images/dining_hall_hanok_1796984887615.jpg';
import saigonFacadeNight from '@/src/assets/images/saigon_facade_night_1796984889304.jpg';

export const FALLBACK_IMAGES = {
  heroBbq: heroKoreanBbq.src,
  storyHeritage: storyKitchenHeritage.src,
  hanwooGalbi: signatureHanwooGalbi.src,
  bibimbapPot: signatureBibimbapPot.src,
  diningHall: diningHallHanok.src,
  saigonFacade: saigonFacadeNight.src,
} as const;

export type FallbackImageKey = keyof typeof FALLBACK_IMAGES;
