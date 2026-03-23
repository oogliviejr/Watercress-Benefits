import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

const MACROS = [
  { label: "Calories", value: "11", unit: "kcal", percent: 0.8, color: "#52B788" },
  { label: "Protein", value: "2.3", unit: "g", percent: 55, color: "#74C69D" },
  { label: "Carbs", value: "1.3", unit: "g", percent: 20, color: "#95D5B2" },
  { label: "Fat", value: "0.1", unit: "g", percent: 5, color: "#B7E4C7" },
  { label: "Fiber", value: "0.5", unit: "g", percent: 18, color: "#D8F3DC" },
];

const VITAMINS = [
  { name: "Vitamin K", amount: "250μg", dv: 208, color: "#52B788" },
  { name: "Vitamin C", amount: "43mg", dv: 48, color: "#74C69D" },
  { name: "Vitamin A", amount: "1085 IU", dv: 22, color: "#95D5B2" },
  { name: "Folate (B9)", amount: "9μg", dv: 2, color: "#B7E4C7" },
  { name: "Calcium", amount: "120mg", dv: 12, color: "#2D6A4F" },
  { name: "Iron", amount: "0.2mg", dv: 1, color: "#52B788" },
  { name: "Manganese", amount: "0.2mg", dv: 9, color: "#74C69D" },
  { name: "Potassium", amount: "330mg", dv: 7, color: "#95D5B2" },
];

const COMPOUNDS = [
  {
    name: "Glucosinolates",
    role: "Precursors to cancer-fighting isothiocyanates",
    icon: "flask" as const,
  },
  {
    name: "Lutein & Zeaxanthin",
    role: "Eye-protective carotenoids against macular degeneration",
    icon: "eye" as const,
  },
  {
    name: "Beta-Carotene",
    role: "Antioxidant that converts to vitamin A in the body",
    icon: "sunny" as const,
  },
  {
    name: "Isothiocyanates",
    role: "Potent anti-cancer compounds released during chewing",
    icon: "shield-checkmark" as const,
  },
];

function BarRow({ label, value, unit, percent, color, textColor, mutedColor, borderColor }: {
  label: string; value: string; unit: string; percent: number; color: string;
  textColor: string; mutedColor: string; borderColor: string;
}) {
  return (
    <View style={styles.macroRow}>
      <View style={styles.macroLabelRow}>
        <Text style={[styles.macroLabel, { color: textColor, fontFamily: "Inter_500Medium" }]}>
          {label}
        </Text>
        <Text style={[styles.macroValue, { color: textColor, fontFamily: "Inter_700Bold" }]}>
          {value}
          <Text style={[styles.macroUnit, { color: mutedColor, fontFamily: "Inter_400Regular" }]}>
            {" "}{unit}
          </Text>
        </Text>
      </View>
      <View style={[styles.barTrack, { backgroundColor: borderColor }]}>
        <View style={[styles.barFill, { backgroundColor: color, width: `${Math.min(percent, 100)}%` as any }]} />
      </View>
    </View>
  );
}

function DVRow({ name, amount, dv, color, textColor, mutedColor, cardColor }: {
  name: string; amount: string; dv: number; color: string;
  textColor: string; mutedColor: string; cardColor: string;
}) {
  const pct = Math.min(dv, 100);
  return (
    <View style={[styles.dvRow, { backgroundColor: cardColor }]}>
      <View style={styles.dvLeft}>
        <Text style={[styles.dvName, { color: textColor, fontFamily: "Inter_500Medium" }]}>{name}</Text>
        <Text style={[styles.dvAmount, { color: mutedColor, fontFamily: "Inter_400Regular" }]}>{amount}</Text>
      </View>
      <View style={styles.dvRight}>
        <Text style={[styles.dvPercent, { color, fontFamily: "Inter_700Bold" }]}>{dv}%</Text>
        <Text style={[styles.dvDv, { color: mutedColor, fontFamily: "Inter_400Regular" }]}>DV</Text>
      </View>
      <View style={styles.dvBarWrap}>
        <View style={[styles.dvBar, { backgroundColor: color, width: `${pct}%` as any }]} />
      </View>
    </View>
  );
}

export default function NutritionScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const C = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: C.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: topPad + 16, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.pageTitle, { color: C.text, fontFamily: "Inter_700Bold" }]}>
          Nutrition Facts
        </Text>
        <Text style={[styles.pageSubtitle, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
          Per 100g raw watercress
        </Text>

        <View style={[styles.section, { backgroundColor: C.card, borderColor: C.border }]}>
          <Text style={[styles.sectionTitle, { color: C.text, fontFamily: "Inter_600SemiBold" }]}>
            Macronutrients
          </Text>
          {MACROS.map((m) => (
            <BarRow
              key={m.label}
              {...m}
              textColor={C.text}
              mutedColor={C.textMuted}
              borderColor={C.backgroundSecondary}
            />
          ))}
        </View>

        <Text style={[styles.sectionLabel, { color: C.textMuted, fontFamily: "Inter_600SemiBold" }]}>
          VITAMINS & MINERALS
        </Text>
        <View style={[styles.dvGrid]}>
          {VITAMINS.map((v) => (
            <DVRow
              key={v.name}
              {...v}
              textColor={C.text}
              mutedColor={C.textMuted}
              cardColor={C.card}
            />
          ))}
        </View>

        <Text style={[styles.sectionLabel, { color: C.textMuted, fontFamily: "Inter_600SemiBold" }]}>
          BIOACTIVE COMPOUNDS
        </Text>
        {COMPOUNDS.map((c) => (
          <View key={c.name} style={[styles.compoundCard, { backgroundColor: C.card, borderColor: C.border }]}>
            <View style={[styles.compoundIcon, { backgroundColor: C.accentSoft }]}>
              <Ionicons name={c.icon} size={20} color={C.primary} />
            </View>
            <View style={styles.compoundText}>
              <Text style={[styles.compoundName, { color: C.text, fontFamily: "Inter_600SemiBold" }]}>
                {c.name}
              </Text>
              <Text style={[styles.compoundRole, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
                {c.role}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 20 },
  pageTitle: { fontSize: 34, letterSpacing: -0.5, marginBottom: 4 },
  pageSubtitle: { fontSize: 15, marginBottom: 24 },
  section: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
    marginBottom: 24,
    gap: 16,
  },
  sectionTitle: { fontSize: 17, marginBottom: 4 },
  sectionLabel: {
    fontSize: 11,
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  macroRow: { gap: 8 },
  macroLabelRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  macroLabel: { fontSize: 15 },
  macroValue: { fontSize: 16 },
  macroUnit: { fontSize: 13 },
  barTrack: { height: 8, borderRadius: 4, overflow: "hidden" },
  barFill: { height: 8, borderRadius: 4 },
  dvGrid: { gap: 8, marginBottom: 24 },
  dvRow: {
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    overflow: "hidden",
  },
  dvLeft: { marginBottom: 2 },
  dvRight: { position: "absolute", top: 14, right: 16, flexDirection: "row", alignItems: "baseline", gap: 2 },
  dvName: { fontSize: 15 },
  dvAmount: { fontSize: 13 },
  dvPercent: { fontSize: 17 },
  dvDv: { fontSize: 12 },
  dvBarWrap: { height: 4, backgroundColor: "rgba(0,0,0,0.06)", borderRadius: 2, marginTop: 8, overflow: "hidden" },
  dvBar: { height: 4, borderRadius: 2 },
  compoundCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  compoundIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  compoundText: { flex: 1, gap: 4 },
  compoundName: { fontSize: 15 },
  compoundRole: { fontSize: 13, lineHeight: 19 },
});
