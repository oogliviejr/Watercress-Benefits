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
    title: "Rich in Antioxidants",
    description:
      "Packed with glucosinolates and beta-carotene that protect cells from oxidative damage and reduce chronic disease risk.",
    color: "#52B788",
  },
  {
    id: "bone",
    icon: "bone" as const,
    iconLib: "material",
    title: "Supports Bone Health",
    description:
      "High vitamin K content supports bone mineralization, while calcium contributes to bone density and strength.",
    color: "#74C69D",
  },
  {
    id: "heart",
    icon: "heart" as const,
    iconLib: "ionicons",
    title: "Heart Protective",
    description:
      "Anti-inflammatory properties help reduce blood pressure and improve cholesterol levels for a healthier heart.",
    color: "#D62828",
  },
  {
    id: "cancer",
    icon: "flask" as const,
    iconLib: "ionicons",
    title: "Cancer-Fighting Compounds",
    description:
      "Glucosinolates break into isothiocyanates which research links to inhibiting cancer cell growth in lung and breast tissue.",
    color: "#2D6A4F",
  },
  {
    id: "eye",
    icon: "eye" as const,
    iconLib: "ionicons",
    title: "Eye Health",
    description:
      "Lutein and zeaxanthin protect against age-related macular degeneration and help maintain sharp vision.",
    color: "#F4A261",
  },
  {
    id: "immune",
    icon: "fitness" as const,
    iconLib: "ionicons",
    title: "Immune Support",
    description:
      "Exceptional vitamin C content strengthens immune defenses and supports collagen synthesis throughout the body.",
    color: "#E76F51",
  },
  {
    id: "inflammation",
    icon: "flame" as const,
    iconLib: "ionicons",
    title: "Anti-Inflammatory",
    description:
      "Phytonutrients reduce systemic inflammation linked to arthritis, cardiovascular disease, and metabolic disorders.",
    color: "#A8DADC",
  },
  {
    id: "lowcal",
    icon: "leaf" as const,
    iconLib: "ionicons",
    title: "Nutrient-Dense & Low Calorie",
    description:
      "Only 11 calories per 100g, yet bursting with vitamins C, K, A, calcium, iron, and manganese.",
    color: "#95D5B2",
  },
];

interface BenefitCardProps {
  item: (typeof BENEFITS)[0];
  index: number;
}

function BenefitCard({ item, index }: BenefitCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const C = isDark ? Colors.dark : Colors.light;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
    }).start();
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
      <View style={[styles.iconBadge, { backgroundColor: item.color + "22" }]}>
        {item.iconLib === "ionicons" ? (
          <Ionicons name={item.icon as any} size={26} color={item.color} />
        ) : (
          <MaterialCommunityIcons name={item.icon as any} size={26} color={item.color} />
        )}
      </View>
      <View style={styles.cardText}>
        <Text style={[styles.cardTitle, { color: C.text, fontFamily: "Inter_600SemiBold" }]}>
          {item.title}
        </Text>
        <Text style={[styles.cardDesc, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
          {item.description}
        </Text>
      </View>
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
            <Ionicons name="leaf" size={16} color={C.primary} />
            <Text style={[styles.heroBadgeText, { color: C.primary, fontFamily: "Inter_600SemiBold" }]}>
              Superfood
            </Text>
          </View>
          <Text style={[styles.heroTitle, { color: C.text, fontFamily: "Inter_700Bold" }]}>
            Watercress
          </Text>
          <Text style={[styles.heroSubtitle, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
            One of nature's most nutrient-dense greens — discover what makes it so powerful.
          </Text>

          <View style={[styles.statsRow, { backgroundColor: C.backgroundSecondary, borderColor: C.border }]}>
            {[
              { label: "Vitamins", value: "C, K, A" },
              { label: "Calories", value: "11 / 100g" },
              { label: "Minerals", value: "Ca, Fe, Mn" },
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
        </View>

        <Text style={[styles.sectionLabel, { color: C.textMuted, fontFamily: "Inter_600SemiBold" }]}>
          HEALTH BENEFITS
        </Text>

        {BENEFITS.map((item, index) => (
          <BenefitCard key={item.id} item={item} index={index} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 28,
  },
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
  heroBadgeText: {
    fontSize: 13,
    letterSpacing: 0.3,
  },
  heroTitle: {
    fontSize: 42,
    lineHeight: 50,
    marginBottom: 10,
    letterSpacing: -1,
  },
  heroSubtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontSize: 15,
  },
  statLabel: {
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    height: 32,
  },
  sectionLabel: {
    fontSize: 11,
    letterSpacing: 1.5,
    marginBottom: 14,
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  iconBadge: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  cardText: {
    flex: 1,
    gap: 5,
  },
  cardTitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  cardDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
});
