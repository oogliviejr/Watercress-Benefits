import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useRef } from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

const BENEFITS = [
  {
    id: "antioxidants",
    icon: "shield-checkmark" as const,
    iconLib: "ionicons",
    title: "Antioxidant Defense",
    doctorNote: "Clinically linked to reduced oxidative stress markers",
    description:
      "Glucosinolates and beta-carotene are well-documented in peer-reviewed research for reducing oxidative damage. Physicians recommend antioxidant-rich foods to lower chronic disease risk.",
    color: "#52B788",
    tag: "Evidence-Based",
  },
  {
    id: "bone",
    icon: "bone" as const,
    iconLib: "material",
    title: "Bone Density Support",
    doctorNote: "Recommended by orthopedic specialists for vitamin K intake",
    description:
      "Vitamin K is essential for osteocalcin activation — the protein that binds calcium into bone matrix. Doctors often recommend K-rich foods alongside calcium for optimal bone health.",
    color: "#74C69D",
    tag: "Orthopedic Health",
  },
  {
    id: "heart",
    icon: "heart" as const,
    iconLib: "ionicons",
    title: "Cardiovascular Protection",
    doctorNote: "Cardiologists note anti-inflammatory and vasodilatory effects",
    description:
      "Studies show regular consumption of cruciferous greens like watercress correlates with lower LDL cholesterol and reduced arterial inflammation — key risk factors for heart disease.",
    color: "#D62828",
    tag: "Cardiology",
  },
  {
    id: "cancer",
    icon: "flask" as const,
    iconLib: "ionicons",
    title: "Cancer Risk Reduction",
    doctorNote: "Oncologists highlight isothiocyanate research",
    description:
      "Watercress contains PEITC (phenethyl isothiocyanate), studied in clinical trials for inhibiting breast and lung cancer cell proliferation. The American Cancer Society endorses cruciferous vegetable intake.",
    color: "#2D6A4F",
    tag: "Oncology Research",
  },
  {
    id: "eye",
    icon: "eye" as const,
    iconLib: "ionicons",
    title: "Vision Preservation",
    doctorNote: "Ophthalmologists recommend lutein for macular health",
    description:
      "Lutein and zeaxanthin accumulate in the macular pigment of the retina. Clinical studies confirm they lower risk of age-related macular degeneration by up to 43% with regular dietary intake.",
    color: "#F4A261",
    tag: "Ophthalmology",
  },
  {
    id: "immune",
    icon: "fitness" as const,
    iconLib: "ionicons",
    title: "Immune System Fortification",
    doctorNote: "Immunologists cite high-bioavailability vitamin C",
    description:
      "Vitamin C from whole-food sources like watercress has superior bioavailability versus supplements. It stimulates white blood cell production and supports the skin's barrier against pathogens.",
    color: "#E76F51",
    tag: "Immunology",
  },
  {
    id: "inflammation",
    icon: "flame" as const,
    iconLib: "ionicons",
    title: "Systemic Inflammation Control",
    doctorNote: "Rheumatologists recommend for inflammatory conditions",
    description:
      "Chronic low-grade inflammation underlies arthritis, metabolic syndrome, and cardiovascular disease. Watercress phytonutrients measurably reduce C-reactive protein (CRP) — a key inflammation biomarker.",
    color: "#A8DADC",
    tag: "Rheumatology",
  },
  {
    id: "lowcal",
    icon: "leaf" as const,
    iconLib: "ionicons",
    title: "Micronutrient Density",
    doctorNote: "Nutritionists rank it #1 on the Aggregate Nutrient Density Index",
    description:
      "Watercress scores 100/100 on the CDC's ANDI scale — the highest of any food. Dietitians prescribe it for patients needing to maximize nutrition while maintaining caloric restriction.",
    color: "#95D5B2",
    tag: "Dietetics",
  },
];

interface BenefitCardProps {
  item: (typeof BENEFITS)[0];
  index: number;
}

function BenefitCard({ item }: BenefitCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const C = isDark ? Colors.dark : Colors.light;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true, speed: 50 }).start();
  };
  const onPressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 50 }).start();
  };

  return (
    <Animated.View
      style={[
        styles.card,
        { backgroundColor: C.card, borderColor: C.border, transform: [{ scale: scaleAnim }] },
      ]}
      onTouchStart={onPressIn}
      onTouchEnd={onPressOut}
    >
      <View style={styles.cardTop}>
        <View style={[styles.iconBadge, { backgroundColor: item.color + "22" }]}>
          {item.iconLib === "ionicons" ? (
            <Ionicons name={item.icon as any} size={24} color={item.color} />
          ) : (
            <MaterialCommunityIcons name={item.icon as any} size={24} color={item.color} />
          )}
        </View>
        <View style={[styles.tagPill, { backgroundColor: item.color + "18" }]}>
          <Text style={[styles.tagText, { color: item.color, fontFamily: "Inter_600SemiBold" }]}>
            {item.tag}
          </Text>
        </View>
      </View>
      <Text style={[styles.cardTitle, { color: C.text, fontFamily: "Inter_600SemiBold" }]}>
        {item.title}
      </Text>
      <View style={[styles.doctorRow, { backgroundColor: C.accentSoft }]}>
        <Ionicons name="medical" size={12} color={C.primary} />
        <Text style={[styles.doctorNote, { color: C.primary, fontFamily: "Inter_500Medium" }]}>
          {item.doctorNote}
        </Text>
      </View>
      <Text style={[styles.cardDesc, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
        {item.description}
      </Text>
    </Animated.View>
  );
}

export default function BenefitsScreen() {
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
        <View style={styles.header}>
          <View style={[styles.heroBadge, { backgroundColor: C.accentSoft }]}>
            <Ionicons name="medical" size={14} color={C.primary} />
            <Text style={[styles.heroBadgeText, { color: C.primary, fontFamily: "Inter_600SemiBold" }]}>
              Doctor's Orders
            </Text>
          </View>
          <Text style={[styles.heroTitle, { color: C.text, fontFamily: "Inter_700Bold" }]}>
            Watercress
          </Text>
          <Text style={[styles.heroSubtitle, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Clinically studied and physician-endorsed — here's what the science says about this remarkable green.
          </Text>

          <View style={[styles.statsRow, { backgroundColor: C.backgroundSecondary, borderColor: C.border }]}>
            {[
              { label: "ANDI Score", value: "100/100" },
              { label: "Vitamins", value: "C, K, A" },
              { label: "Calories", value: "11/100g" },
            ].map((stat, i) => (
              <React.Fragment key={stat.label}>
                {i > 0 && <View style={[styles.statDivider, { backgroundColor: C.border }]} />}
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: C.primary, fontFamily: "Inter_700Bold" }]}>
                    {stat.value}
                  </Text>
                  <Text style={[styles.statLabel, { color: C.textMuted, fontFamily: "Inter_400Regular" }]}>
                    {stat.label}
                  </Text>
                </View>
              </React.Fragment>
            ))}
          </View>

          <View style={[styles.disclaimerBox, { backgroundColor: C.backgroundSecondary, borderColor: C.border }]}>
            <Ionicons name="information-circle-outline" size={16} color={C.textMuted} />
            <Text style={[styles.disclaimerText, { color: C.textMuted, fontFamily: "Inter_400Regular" }]}>
              Information is for educational purposes. Always consult your physician before changing your diet.
            </Text>
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: C.textMuted, fontFamily: "Inter_600SemiBold" }]}>
          CLINICAL BENEFITS
        </Text>

        {BENEFITS.map((item, index) => (
          <BenefitCard key={item.id} item={item} index={index} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 20 },
  header: { marginBottom: 28 },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    marginBottom: 14,
  },
  heroBadgeText: { fontSize: 13, letterSpacing: 0.3 },
  heroTitle: { fontSize: 42, lineHeight: 50, marginBottom: 10, letterSpacing: -1 },
  heroSubtitle: { fontSize: 16, lineHeight: 24, marginBottom: 20 },
  statsRow: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  statItem: { flex: 1, alignItems: "center", gap: 4 },
  statValue: { fontSize: 15 },
  statLabel: { fontSize: 11 },
  statDivider: { width: 1, height: 32 },
  disclaimerBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  disclaimerText: { fontSize: 12, lineHeight: 18, flex: 1 },
  sectionLabel: { fontSize: 11, letterSpacing: 1.5, marginBottom: 14 },
  card: {
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 14,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconBadge: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  tagPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  tagText: { fontSize: 11, letterSpacing: 0.3 },
  cardTitle: { fontSize: 18, lineHeight: 24 },
  doctorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  doctorNote: { fontSize: 12, lineHeight: 16 },
  cardDesc: { fontSize: 14, lineHeight: 21 },
});
