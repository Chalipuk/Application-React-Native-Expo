import React from 'react';
import {
  View, Text, Switch, TouchableOpacity,
  ScrollView, StyleSheet, Platform,
} from 'react-native';
import { useTheme, Theme } from '../../components/ThemeContext';

const SECTIONS = [
  {
    title: 'Display',
    items: [
      { key: 'darkMode',        label: 'Dark Mode',         type: 'toggle', icon: '🌙' },
    ],
  },
  {
    title: 'Account',
    items: [
      { key: 'editProfile',     label: 'Edit Profile',      type: 'link', icon: '👤' },
      { key: 'changePassword',  label: 'Change Password',   type: 'link', icon: '🔒' },
      { key: 'notifications',   label: 'Notifications',     type: 'link', icon: '🔔' },
    ],
  },
  {
    title: 'General',
    items: [
      { key: 'language',        label: 'Language',          type: 'link', icon: '🌐' },
      { key: 'privacy',         label: 'Privacy',           type: 'link', icon: '🛡️' },
      { key: 'about',           label: 'About App',         type: 'link', icon: 'ℹ️' },
    ],
  },
];

export default function SettingsScreen() {
  const { mode, C, toggleTheme } = useTheme();
  const s = makeStyles(C);

  function renderItem(item: any) {
    if (item.type === 'toggle') {
      return (
        <View style={s.item}>
          <Text style={s.itemIcon}>{item.icon}</Text>
          <Text style={s.itemLabel}>{item.label}</Text>
          <Switch
            value={mode === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{ false: C.border, true: C.accent }}
            thumbColor="#fff"
          />
        </View>
      );
    }
    return (
      <TouchableOpacity style={s.item} activeOpacity={0.7}>
        <Text style={s.itemIcon}>{item.icon}</Text>
        <Text style={s.itemLabel}>{item.label}</Text>
        <Text style={s.chevron}>›</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={s.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {SECTIONS.map((section) => (
          <View key={section.title} style={s.section}>
            <Text style={s.sectionTitle}>{section.title}</Text>
            <View style={s.card}>
              {section.items.map((item, i) => (
                <View key={item.key}>
                  {renderItem(item)}
                  {i < section.items.length - 1 && <View style={s.divider} />}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Logout */}
        <View style={s.section}>
          <View style={s.card}>
            <TouchableOpacity style={s.item} activeOpacity={0.7}>
              <Text style={s.itemIcon}>🚪</Text>
              <Text style={[s.itemLabel, { color: '#e05c5c' }]}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function makeStyles(C: Theme) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: C.bg },

    section: { paddingHorizontal: 20, marginTop: 24 },
    sectionTitle: {
      fontSize: 12, fontWeight: '600', color: C.muted,
      letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 8, marginLeft: 4,
    },

    card: {
      backgroundColor: C.card, borderRadius: 16,
      overflow: 'hidden', borderWidth: 1, borderColor: C.border,
    },

    item: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
    itemIcon: { fontSize: 18, marginRight: 12 },
    itemLabel: { flex: 1, fontSize: 15, color: C.text },
    chevron: { fontSize: 20, color: C.muted },

    divider: { height: 1, backgroundColor: C.border, marginLeft: 48 },
  });
}