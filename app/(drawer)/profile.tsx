import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Platform,
} from 'react-native';
import { useTheme, Theme } from '../../components/ThemeContext';

// ============================================================
// DATA
// ============================================================
const USER = {
  name:      'Chalida Pulkerd',
  handle:    '@chalida.p',
  bio:       '💻 Developer : Mobile (Flutter - React Native)',
  link:      'linktr.ee/chalida.p',
  initials:  'CP',
  posts:     0,
  followers: '200',
  following: 100,
};

const HIGHLIGHTS  = ['🌿 Life', '🍜 Food', '📷 Film', '🎵 Music'];
const TABS        = ['Posts', 'Reels', 'Tagged'];
const POST_COLORS = ['#f9c6d0','#c6d9f9','#c6f9d4','#f9f0c6','#e8c6f9','#f9d9c6','#d0f9f6','#f9e4c6','#ddf9c6'];

// ============================================================
// MAIN SCREEN
// ============================================================
export default function ProfileScreen() {
  const { C } = useTheme(); // ✅ ดึง C จาก Context
  const s = makeStyles(C);
  const [activeTab, setActiveTab] = useState('Posts');

  return (
    <View style={s.root}>
      <Header s={s} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <AvatarStats s={s} />
        <Bio s={s} />
        <ActionButtons s={s} />
        <Highlights s={s} />
        <Tabs s={s} C={C} active={activeTab} onPress={setActiveTab} />
        <PostGrid s={s} />
      </ScrollView>
      <BottomNav s={s} C={C} />
    </View>
  );
}

// ============================================================
// COMPONENTS
// ============================================================
function Header({ s }: any) {
  return (
    <View style={s.header}>
      <Text style={s.headerTitle}>{USER.handle}</Text>
      <View style={s.row}>
        <TouchableOpacity><Text style={s.icon}>+</Text></TouchableOpacity>
        <TouchableOpacity><Text style={s.icon}>☰</Text></TouchableOpacity>
      </View>
    </View>
  );
}

function AvatarStats({ s }: any) {
  const stats = [
    { label: 'Posts',     value: USER.posts },
    { label: 'Followers', value: USER.followers },
    { label: 'Following', value: USER.following },
  ];
  return (
    <View style={[s.row, s.px, { marginTop: 12, alignItems: 'flex-end' }]}>
      <View style={s.avatarRing}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{USER.initials}</Text>
        </View>
      </View>
      {stats.map((stat) => (
        <View key={stat.label} style={s.statItem}>
          <Text style={s.statValue}>{stat.value}</Text>
          <Text style={s.statLabel}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
}

function Bio({ s }: any) {
  return (
    <View style={[s.px, { marginTop: 14 }]}>
      <Text style={s.name}>{USER.name}</Text>
      <Text style={s.handle}>{USER.handle}</Text>
      <Text style={s.bio}>{USER.bio}</Text>
      <Text style={s.link}>🔗 {USER.link}</Text>
    </View>
  );
}

function ActionButtons({ s }: any) {
  return (
    <View style={[s.row, s.px, { marginTop: 16, gap: 8 }]}>
      <TouchableOpacity style={[s.btn, s.btnPrimary]} activeOpacity={0.85}>
        <Text style={s.btnPrimaryText}>Follow</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[s.btn, s.btnGhost]} activeOpacity={0.85}>
        <Text style={s.btnGhostText}>Message</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.btnMore} activeOpacity={0.85}>
        <Text style={s.btnGhostText}>···</Text>
      </TouchableOpacity>
    </View>
  );
}

function Highlights({ s }: any) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}
      contentContainerStyle={[s.px, { gap: 14, marginTop: 20 }]}>
      {HIGHLIGHTS.map((h) => {
        const [emoji, label] = h.split(' ');
        return (
          <TouchableOpacity key={h} style={s.highlightItem} activeOpacity={0.75}>
            <View style={s.highlightRing}>
              <View style={s.highlightInner}>
                <Text style={{ fontSize: 22 }}>{emoji}</Text>
              </View>
            </View>
            <Text style={s.statLabel}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

function Tabs({ s, C, active, onPress }: any) {
  return (
    <View style={[s.row, s.tabBar]}>
      {TABS.map((tab) => (
        <TouchableOpacity key={tab} style={[s.tab, active === tab && s.tabActive]}
          onPress={() => onPress(tab)} activeOpacity={0.7}>
          <Text style={[s.tabText, active === tab && s.tabTextActive]}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function PostGrid({ s }: any) {
  return (
    <View style={[s.row, { flexWrap: 'wrap', paddingBottom: 100 }]}>
      {POST_COLORS.map((bg, i) => (
        <TouchableOpacity key={i} style={[s.postTile, { backgroundColor: bg }]} activeOpacity={0.85}>
          <Text style={{ fontSize: 26, opacity: 0.35 }}>◈</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function BottomNav({ s, C }: any) {
  const items = [
    { icon: '⌂', label: 'Home' },
    { icon: '⊕', label: 'Search' },
    { icon: '+',  label: 'New' },
    { icon: '♡', label: 'Activity' },
    { icon: '◉', label: 'Profile', active: true },
  ];
  return (
    <View style={s.bottomNav}>
      {items.map((n) => (
        <TouchableOpacity key={n.label} style={s.navItem} activeOpacity={0.7}>
          <Text style={[s.icon, n.active && { color: C.accent }]}>{n.icon}</Text>
          <Text style={[s.statLabel, n.active && { color: C.accent }]}>{n.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ============================================================
// STYLES
// ============================================================
function makeStyles(C: Theme) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: C.bg },
    row:  { flexDirection: 'row', alignItems: 'center' },
    px:   { paddingHorizontal: 20 },

    header: {
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
      paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 56 : 20, paddingBottom: 10,
    },
    headerTitle: { fontSize: 18, fontWeight: '600', color: C.text, letterSpacing: -0.3 },
    icon:        { fontSize: 20, color: C.sub, marginLeft: 14 },

    avatarRing: { width: 88, height: 88, borderRadius: 28, borderWidth: 2.5, borderColor: C.accent, padding: 3, marginRight: 8 },
    avatar:     { flex: 1, borderRadius: 22, backgroundColor: C.avatarBg, alignItems: 'center', justifyContent: 'center' },
    avatarText: { fontSize: 28, fontWeight: '700', color: C.avatarText },

    statItem:  { flex: 1, alignItems: 'center' },
    statValue: { fontSize: 20, fontWeight: '700', color: C.text },
    statLabel: { fontSize: 11, color: C.muted, marginTop: 3 },

    name:   { fontSize: 16, fontWeight: '600', color: C.text },
    handle: { fontSize: 13, color: C.accent, marginTop: 2 },
    bio:    { fontSize: 13, color: C.sub, marginTop: 6, lineHeight: 20 },
    link:   { fontSize: 13, color: C.accent, marginTop: 4 },

    btn:            { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
    btnPrimary:     { backgroundColor: C.accent },
    btnPrimaryText: { fontSize: 14, fontWeight: '600', color: '#fff' },
    btnGhost:       { backgroundColor: C.btnGhost, borderWidth: 1, borderColor: C.border },
    btnGhostText:   { fontSize: 14, color: C.sub },
    btnMore:        { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, backgroundColor: C.btnGhost, borderWidth: 1, borderColor: C.border },

    highlightItem:  { alignItems: 'center', gap: 5 },
    highlightRing:  { width: 60, height: 60, borderRadius: 20, borderWidth: 2.5, borderColor: C.accent, padding: 3 },
    highlightInner: { flex: 1, borderRadius: 16, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center' },

    tabBar:        { borderBottomWidth: 1, borderBottomColor: C.border, marginTop: 18 },
    tab:           { flex: 1, paddingVertical: 11, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent', marginBottom: -1 },
    tabActive:     { borderBottomColor: C.accent },
    tabText:       { fontSize: 13, color: C.muted },
    tabTextActive: { color: C.accent, fontWeight: '500' },

    postTile: { width: '33.33%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center', padding: 1 },

    bottomNav: {
      position: 'absolute', bottom: 0, left: 0, right: 0,
      flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
      backgroundColor: C.navBg, borderTopWidth: 1, borderTopColor: C.border,
      paddingBottom: Platform.OS === 'ios' ? 20 : 8, paddingTop: 10,
    },
    navItem: { flex: 1, alignItems: 'center', gap: 3 },
  });
}