import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInUp } from 'react-native-reanimated';
import MeshBackground from '../components/MeshBackground';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import { getPartners, getStakes } from '../utils/storage';
import { Partner, Stake } from '../constants/data';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }: any) {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [stakes, setStakes] = useState<Stake[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({ streak: 12, hours: 48, sol: 7.6 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [p, s] = await Promise.all([getPartners(), getStakes()]);
    setPartners(p.slice(0, 4));
    setStakes(s);
    const totalSol = s.reduce((acc, stake) => acc + stake.amount, 0);
    setStats(prev => ({ ...prev, sol: totalSol }));
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const renderPartnerItem = ({ item, index }: { item: Partner; index: number }) => (
    <Animated.View entering={FadeInUp.delay(index * 100)}>
      <TouchableOpacity style={styles.partnerItem}>
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { backgroundColor: item.isOnline ? '#10b981' : '#6b7280' }]}>
            <Text style={styles.avatarText}>{item.name[0]}</Text>
          </View>
          {item.isOnline && <View style={styles.onlineIndicator} />}
        </View>
        <Text style={styles.partnerName}>{item.name}</Text>
        <Text style={styles.partnerTopic}>{item.focusTopic}</Text>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <MeshBackground>
      <SafeAreaView style={styles.container}>
        <ScrollView
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#f472b6" />}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good Evening,</Text>
              <Text style={styles.name}>Alex</Text>
            </View>
            <TouchableOpacity style={styles.profileButton}>
              <Text style={styles.profileText}>A</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statsContainer}>
            <Animated.View entering={FadeInUp.delay(100)} style={styles.statBox}>
              <GlassCard style={styles.statCard}>
                <Text style={styles.statNumber}>{stats.streak}</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </GlassCard>
            </Animated.View>
            <Animated.View entering={FadeInUp.delay(200)} style={styles.statBox}>
              <GlassCard style={styles.statCard}>
                <Text style={styles.statNumber}>{stats.hours}</Text>
                <Text style={styles.statLabel}>Focus Hours</Text>
              </GlassCard>
            </Animated.View>
            <Animated.View entering={FadeInUp.delay(300)} style={styles.statBox}>
              <GlassCard style={styles.statCard}>
                <Text style={styles.statNumber}>{stats.sol} SOL</Text>
                <Text style={styles.statLabel}>Staked</Text>
              </GlassCard>
            </Animated.View>
          </View>

          <Animated.View entering={FadeInUp.delay(400)}>
            <GlassCard style={styles.activeSessionCard}>
              <View style={styles.sessionHeader}>
                <View>
                  <Text style={styles.sessionTitle}>Ready to Focus?</Text>
                  <Text style={styles.sessionSubtitle}>Join a body-doubling session</Text>
                </View>
                <View style={styles.pulse}>
                  <View style={styles.pulseDot} />
                </View>
              </View>
              <GradientButton
                title="Start Focus Session"
                onPress={() => navigation.navigate('Timer')}
                style={styles.sessionButton}
              />
            </GlassCard>
          </Animated.View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Active Partners</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Partners')}>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={partners}
              renderItem={renderPartnerItem}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.partnersList}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Stakes</Text>
            {stakes.slice(0, 3).map((stake, index) => (
              <Animated.View key={stake.id} entering={FadeInUp.delay(500 + index * 100)}>
                <GlassCard style={styles.stakeItem}>
                  <View style={styles.stakeInfo}>
                    <Text style={styles.stakeGoal}>{stake.goal}</Text>
                    <Text style={styles.stakeDeadline}>Due {stake.deadline}</Text>
                  </View>
                  <View style={styles.stakeAmount}>
                    <Text style={styles.stakeValue}>{stake.amount} SOL</Text>
                  </View>
                </GlassCard>
              </Animated.View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </MeshBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  greeting: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
  },
  name: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 28,
    color: 'white',
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f472b6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 18,
    color: 'white',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
  },
  statCard: {
    alignItems: 'center',
    padding: 16,
  },
  statNumber: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 20,
    color: 'white',
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  activeSessionCard: {
    marginBottom: 24,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sessionTitle: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 20,
    color: 'white',
  },
  sessionSubtitle: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
  },
  pulse: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#10b981',
  },
  sessionButton: {
    width: '100%',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 18,
    color: 'white',
  },
  seeAll: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 14,
    color: '#f472b6',
  },
  partnersList: {
    paddingRight: 16,
    gap: 12,
  },
  partnerItem: {
    alignItems: 'center',
    marginRight: 16,
    width: 80,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  avatarText: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 24,
    color: 'white',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10b981',
    borderWidth: 2,
    borderColor: '#0f172a',
  },
  partnerName: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
  },
  partnerTopic: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
  },
  stakeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  stakeInfo: {
    flex: 1,
  },
  stakeGoal: {
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 14,
    color: 'white',
    marginBottom: 4,
  },
  stakeDeadline: {
    fontFamily: 'Manrope_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
  },
  stakeAmount: {
    backgroundColor: 'rgba(244, 114, 182, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  stakeValue: {
    fontFamily: 'Manrope_700Bold',
    fontSize: 14,
    color: '#f472b6',
  },
});