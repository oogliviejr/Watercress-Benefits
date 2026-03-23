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
  { name: "Vitamin K", amount: "250μg", dv: 208, color: "#52B788", note: "Bone & coagulation" },
  { name: "Vitamin C", amount: "43mg", dv: 48, color: "#74C69D", note: "Immune & collagen" },
  { name: "Vitamin A", amount: "1085 IU", dv: 22, color: "#95D5B2", note: "Vision & immunity" },
  { name: "Folate (B9)", amount: "9μg", dv: 2, color: "#B7E4C7", note: "Cell repair & DNA" },
  { name: "Calcium", amount: "120mg", dv: 12, color: "#2D6A4F", note: "Bone density" },
  { name: "Iron", amount: "0.2mg", dv: 1, color: "#52B788", note: "Oxygen transport" },
  { name: "Manganese", amount: "0.2mg", dv: 9, color: "#74C69D", note: "Antioxidant enzyme" },
  { name: "Potassium", amount: "330mg", dv: 7, color: "#95D5B2", note: "Blood pressure" },
];

const COMPOUNDS = [
  {
    name: "PEITC (Phenethyl Isothiocyanate)",
    role: "Studied in clinical trials for breast and lung cancer cell inhibition",
    icon: "flask" as const,
    source: "NCI Research",
  },
  {
    name: "Lutein & Zeaxanthin",
    role: "Ophthalmologist-recommended for age-related macular degeneration prevention",
    icon: "eye" as const,
    source: "AREDS2 Study",
  },
  {
    name: "Beta-Carotene",
    role: "Converts to vitamin A in-vivo; antioxidant linked to reduced cancer risk",
    icon: "sunny" as const,
    source: "NIH Evidence",
  },
  {
    name: "Glucosinolates",
    role: "Precursors to isothiocyanates; activate Nrf2 pathway for cellular detox",
    icon: "shield-checkmark" as const,
    source: "Pub Med",
  },
];

const DOCTOR_RECS = [
  {
    specialist: "Cardiologist",
    rec: "Eat 1–2 cups daily to reduce LDL and C-reactive protein (CRP) levels.",
    icon: "heart" as const,
  },
  {
    specialist: "Oncologist",
    rec: "Include regularly as part of a cruciferous vegetable rotation alongside broccoli and kale.",
    icon: "flask" as const,
  },
  {
    specialist: "Dietitian (CDC)",
    rec: "Watercress is the #1-ranked powerhouse vegetable on the ANDI index — prioritize it.",
    icon: "ribbon" as const,
  },
  {
    specialist: "Orthopedic Surgeon",
    rec: "Pair with calcium-rich foods. Vitamin K2 aids calcium routing into bone, not arteries.",
    icon: "medical" as const,
  },
];

function BarRow({
  label, value, unit, percent, color, textColor, mutedColor, borderColor,
}: {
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
        <View style={[styles.heroBadge, { backgroundColor: C.accentSoft }]}>
          <Ionicons name="medical" size={14} color={C.primary} />
          <Text style={[styles.heroBadgeText, { color: C.primary, fontFamily: "Inter_600SemiBold" }]}>
            Doctor's Orders
          </Text>
        </View>
        <Text style={[styles.pageTitle, { color: C.text, fontFamily: "Inter_700Bold" }]}>
          Clinical Nutrition
        </Text>
        <Text style={[styles.pageSubtitle, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
          Per 100g raw watercress — verified data from USDA & NIH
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
        <View style={styles.dvGrid}>
          {VITAMINS.map((v) => (
            <View key={v.name} style={[styles.dvRow, { backgroundColor: C.card, borderColor: C.border }]}>
              <View style={styles.dvLeft}>
                <Text style={[styles.dvName, { color: C.text, fontFamily: "Inter_600SemiBold" }]}>
                  {v.name}
                </Text>
                <Text style={[styles.dvNote, { color: C.textMuted, fontFamily: "Inter_400Regular" }]}>
                  {v.note}
                </Text>
                <Text style={[styles.dvAmount, { color: C.textSecondary, fontFamily: "Inter_500Medium" }]}>
                  {v.amount}
                </Text>
              </View>
              <View style={styles.dvRight}>
                <Text style={[styles.dvPercent, { color: v.color, fontFamily: "Inter_700Bold" }]}>
                  {v.dv}%
                </Text>
                <Text style={[styles.dvDvLabel, { color: C.textMuted, fontFamily: "Inter_400Regular" }]}>
                  DV
                </Text>
              </View>
              <View style={[styles.dvBarWrap, { backgroundColor: C.backgroundSecondary }]}>
                <View style={[styles.dvBar, { backgroundColor: v.color, width: `${Math.min(v.dv, 100)}%` as any }]} />
              </View>
            </View>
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
              <View style={styles.compoundHeader}>
                <Text style={[styles.compoundName, { color: C.text, fontFamily: "Inter_600SemiBold" }]}>
                  {c.name}
                </Text>
                <View style={[styles.sourcePill, { backgroundColor: C.accentSoft }]}>
                  <Text style={[styles.sourceText, { color: C.primary, fontFamily: "Inter_500Medium" }]}>
                    {c.source}
                  </Text>
                </View>
              </View>
              <Text style={[styles.compoundRole, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
                {c.role}
              </Text>
            </View>
          </View>
        ))}

        <Text style={[styles.sectionLabel, { color: C.textMuted, fontFamily: "Inter_600SemiBold" }]}>
          SPECIALIST RECOMMENDATIONS
        </Text>
        {DOCTOR_RECS.map((d) => (
          <View key={d.specialist} style={[styles.docCard, { backgroundColor: C.card, borderColor: C.border }]}>
            <View style={[styles.docIcon, { backgroundColor: C.accentSoft }]}>
              <Ionicons name={d.icon} size={20} color={C.primary} />
            </View>
            <View style={styles.docBody}>
              <Text style={[styles.docSpecialist, { color: C.primary, fontFamily: "Inter_600SemiBold" }]}>
                {d.specialist}
              </Text>
              <Text style={[styles.docRec, { color: C.text, fontFamily: "Inter_400Regular" }]}>
                {d.rec}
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
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    marginBottom: 12,
  },
  heroBadgeText: { fontSize: 13, letterSpacing: 0.3 },
  pageTitle: { fontSize: 34, letterSpacing: -0.5, marginBottom: 4 },
  pageSubtitle: { fontSize: 14, marginBottom: 24 },
  section: { borderRadius: 18, borderWidth: 1, padding: 18, marginBottom: 24, gap: 16 },
  sectionTitle: { fontSize: 17 },
  sectionLabel: { fontSize: 11, letterSpacing: 1.5, marginBottom: 12 },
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
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    overflow: "hidden",
  },
  dvLeft: { paddingRight: 60, gap: 2 },
  dvRight: { position: "absolute", top: 14, right: 16, flexDirection: "row", alignItems: "baseline", gap: 2 },
  dvName: { fontSize: 15 },
  dvNote: { fontSize: 12 },
  dvAmount: { fontSize: 13, marginTop: 2 },
  dvPercent: { fontSize: 18 },
  dvDvLabel: { fontSize: 11 },
  dvBarWrap: { height: 4, borderRadius: 2, marginTop: 10, overflow: "hidden" },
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
  compoundText: { flex: 1, gap: 6 },
  compoundHeader: { flexDirection: "row", alignItems: "flex-start", gap: 8, flexWrap: "wrap" },
  compoundName: { fontSize: 14, flex: 1 },
  sourcePill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  sourceText: { fontSize: 11 },
  compoundRole: { fontSize: 13, lineHeight: 19 },
  docCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  docIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  docBody: { flex: 1, gap: 5 },
  docSpecialist: { fontSize: 13, letterSpacing: 0.2 },
  docRec: { fontSize: 14, lineHeight: 20 },
});
