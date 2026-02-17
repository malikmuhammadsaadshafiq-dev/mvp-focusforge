import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEMO_PARTNERS, DEMO_STAKES, Partner, Stake } from '../constants/data';

const STORAGE_KEYS = {
  PARTNERS: '@focusforge_partners',
  STAKES: '@focusforge_stakes',
  SESSIONS: '@focusforge_sessions',
  USER_PROFILE: '@focusforge_profile',
};

export async function initStorage() {
  const partners = await AsyncStorage.getItem(STORAGE_KEYS.PARTNERS);
  if (!partners) {
    await AsyncStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(DEMO_PARTNERS));
  }
  
  const stakes = await AsyncStorage.getItem(STORAGE_KEYS.STAKES);
  if (!stakes) {
    await AsyncStorage.setItem(STORAGE_KEYS.STAKES, JSON.stringify(DEMO_STAKES));
  }
}

export async function getPartners(): Promise<Partner[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEYS.PARTNERS);
  return data ? JSON.parse(data) : [];
}

export async function addPartner(partner: Partner) {
  const partners = await getPartners();
  partners.push(partner);
  await AsyncStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(partners));
}

export async function removePartner(id: string) {
  const partners = await getPartners();
  const filtered = partners.filter(p => p.id !== id);
  await AsyncStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(filtered));
}

export async function getStakes(): Promise<Stake[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEYS.STAKES);
  return data ? JSON.parse(data) : [];
}

export async function addStake(stake: Stake) {
  const stakes = await getStakes();
  stakes.push(stake);
  await AsyncStorage.setItem(STORAGE_KEYS.STAKES, JSON.stringify(stakes));
}

export async function deleteStake(id: string) {
  const stakes = await getStakes();
  const filtered = stakes.filter(s => s.id !== id);
  await AsyncStorage.setItem(STORAGE_KEYS.STAKES, JSON.stringify(filtered));
}

export async function updateStake(stake: Stake) {
  const stakes = await getStakes();
  const index = stakes.findIndex(s => s.id === stake.id);
  if (index !== -1) {
    stakes[index] = stake;
    await AsyncStorage.setItem(STORAGE_KEYS.STAKES, JSON.stringify(stakes));
  }
}