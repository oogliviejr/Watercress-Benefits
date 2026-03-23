import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

const RECIPES = [
  {
    id: "salad",
    title: "Anti-Inflammatory Salad",
    time: "10 min",
    tag: "Cardiologist Pick",
    icon: "leaf" as const,
    why: "Raw watercress retains maximum PEITC and antioxidants. Citrus boosts vitamin C absorption.",
    ingredients: [
      "2 cups fresh watercress",
      "1 orange, segmented",
      "¼ red onion, thinly sliced",
      "2 tbsp cold-pressed olive oil",
      "1 tbsp fresh lemon juice",
      "Pinch of sea salt & black pepper",
    ],
    steps: [
      "Wash and spin-dry watercress — moisture dilutes the dressing.",
      "Arrange watercress on a plate with orange and red onion.",
      "Whisk olive oil, lemon juice, salt and pepper.",
      "Dress just before serving to preserve phytonutrients.",
    ],
  },
  {
    id: "soup",
    title: "Bone-Nourishing Soup",
    time: "25 min",
    tag: "Orthopedic Rec.",
    icon: "restaurant" as const,
    why: "Gently heating preserves vitamin K while potatoes add complementary minerals for bone support.",
    ingredients: [
      "4 cups watercress",
      "2 medium potatoes, cubed",
      "1 onion, chopped",
      "3 cups low-sodium vegetable broth",
      "2 tbsp extra-virgin olive oil",
      "Salt & white pepper",
    ],
    steps: [
      "Sauté onion in olive oil until translucent, about 5 minutes.",
      "Add potatoes and broth, bring to a gentle boil.",
      "Simmer 15 minutes until potatoes are fork-tender.",
      "Add watercress and blend until smooth. Do not over-boil.",
      "Season lightly — sodium raises blood pressure.",
    ],
  },
  {
    id: "smoothie",
    title: "Immune-Boost Smoothie",
    time: "5 min",
    tag: "Immunologist Pick",
    icon: "nutrition" as const,
    why: "Whole-food vitamin C from watercress has higher bioavailability than supplements. Ginger adds synergistic anti-inflammatory compounds.",
    ingredients: [
      "1 cup raw watercress",
      "1 green apple, cored",
      "1 ripe banana",
      "1 cup pure coconut water",
      "Juice of ½ lemon",
      "1 tsp freshly grated ginger",
    ],
    steps: [
      "Add all ingredients to a high-speed blender.",
      "Blend 60 seconds until completely smooth.",
      "Consume within 15 minutes — vitamin C degrades rapidly after blending.",
    ],
  },
];

const DOCTOR_TIPS = [
  {
    icon: "cart" as const,
    specialist: "Dietitian",
    title: "How to Select",
    body: "Choose dark, vibrant green bunches with no yellowing. Limp leaves signal nutrient degradation — glucosinolates diminish quickly after harvest.",
  },
  {
    icon: "snow" as const,
    specialist: "Food Scientist",
    title: "Optimal Storage",
    body: "Submerge stems in cold water like fresh-cut flowers. Refrigerate uncovered. Consume within 48 hours for peak PEITC concentration.",
  },
  {
    icon: "flame" as const,
    specialist: "Oncologist",
    title: "Cooking Advice",
    body: "Raw is clinically superior. Heat above 70°C destroys isothiocyanates. If cooking, add watercress in the final 30 seconds off-heat.",
  },
  {
    icon: "warning" as const,
    specialist: "Gastroenterologist",
    title: "Wild Watercress Warning",
    body: "Wild watercress can carry liver fluke (Fasciola hepatica). Never consume wild-harvested watercress raw — always cook thoroughly to 100°C.",
  },
  {
    icon: "heart" as const,
    specialist: "Cardiologist",
    title: "Drug Interactions",
    body: "High vitamin K content can reduce the effectiveness of warfarin (Coumadin). Patients on blood thinners must keep weekly intake consistent.",
  },
  {
    icon: "time" as const,
    specialist: "Nutritionist",
    title: "Best Consumption Window",
    body: "Eat watercress with a fat source — olive oil, avocado — to maximize absorption of fat-soluble vitamins A, K, and carotenoids.",
  },
];

function RecipeCard({ recipe, C }: { recipe: typeof RECIPES[0]; C: typeof Colors.light }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Pressable
      style={[styles.recipeCard, { backgroundColor: C.card, borderColor: C.border }]}
      onPress={() => setExpanded((e) => !e)}
    >
      <View style={styles.recipeHeader}>
        <View style={[styles.recipeIcon, { backgroundColor: C.accentSoft }]}>
          <Ionicons name={recipe.icon} size={22} color={C.primary} />
        </View>
        <View style={styles.recipeMeta}>
          <Text style={[styles.recipeTitle, { color: C.text, fontFamily: "Inter_600SemiBold" }]}>
            {recipe.title}
          </Text>
          <View style={styles.recipeTags}>
            <View style={[styles.tag, { backgroundColor: C.backgroundSecondary }]}>
              <Ionicons name="time-outline" size={11} color={C.textMuted} />
              <Text style={[styles.tagText, { color: C.textMuted, fontFamily: "Inter_400Regular" }]}>
                {recipe.time}
              </Text>
            </View>
            <View style={[styles.tag, { backgroundColor: C.accentSoft }]}>
              <Ionicons name="medical" size={11} color={C.primary} />
              <Text style={[styles.tagText, { color: C.primary, fontFamily: "Inter_500Medium" }]}>
                {recipe.tag}
              </Text>
            </View>
          </View>
        </View>
        <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={20} color={C.textMuted} />
      </View>

      {expanded && (
        <View style={styles.recipeBody}>
          <View style={[styles.divider, { backgroundColor: C.border }]} />
          <View style={[styles.whyBox, { backgroundColor: C.accentSoft }]}>
            <Ionicons name="information-circle" size={14} color={C.primary} />
            <Text style={[styles.whyText, { color: C.primary, fontFamily: "Inter_400Regular" }]}>
              {recipe.why}
            </Text>
          </View>
          <Text style={[styles.subheading, { color: C.textSecondary, fontFamily: "Inter_600SemiBold" }]}>
            Ingredients
          </Text>
          {recipe.ingredients.map((ing) => (
            <View key={ing} style={styles.ingredientRow}>
              <View style={[styles.dot, { backgroundColor: C.primary }]} />
              <Text style={[styles.ingredientText, { color: C.text, fontFamily: "Inter_400Regular" }]}>
                {ing}
              </Text>
            </View>
          ))}
          <Text style={[styles.subheading, { color: C.textSecondary, fontFamily: "Inter_600SemiBold", marginTop: 12 }]}>
            Instructions
          </Text>
          {recipe.steps.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={[styles.stepNum, { backgroundColor: C.primary }]}>
                <Text style={[styles.stepNumText, { fontFamily: "Inter_700Bold" }]}>{i + 1}</Text>
              </View>
              <Text style={[styles.stepText, { color: C.text, fontFamily: "Inter_400Regular" }]}>
                {step}
              </Text>
            </View>
          ))}
        </View>
      )}
    </Pressable>
  );
}

export default function TipsScreen() {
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
          Clinical Tips
        </Text>
        <Text style={[styles.pageSubtitle, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
          Specialist-backed guidance for maximizing watercress benefits
        </Text>

        <Text style={[styles.sectionLabel, { color: C.textMuted, fontFamily: "Inter_600SemiBold" }]}>
          SPECIALIST TIPS
        </Text>
        {DOCTOR_TIPS.map((tip) => (
          <View key={tip.title} style={[styles.tipCard, { backgroundColor: C.card, borderColor: C.border }]}>
            <View style={[styles.tipIcon, { backgroundColor: C.accentSoft }]}>
              <Ionicons name={tip.icon} size={20} color={C.primary} />
            </View>
            <View style={styles.tipBody}>
              <Text style={[styles.tipSpecialist, { color: C.primary, fontFamily: "Inter_600SemiBold" }]}>
                {tip.specialist}
              </Text>
              <Text style={[styles.tipTitle, { color: C.text, fontFamily: "Inter_600SemiBold" }]}>
                {tip.title}
              </Text>
              <Text style={[styles.tipText, { color: C.textSecondary, fontFamily: "Inter_400Regular" }]}>
                {tip.body}
              </Text>
            </View>
          </View>
        ))}

        <Text style={[styles.sectionLabel, { color: C.textMuted, fontFamily: "Inter_600SemiBold", marginTop: 8 }]}>
          DOCTOR-APPROVED RECIPES
        </Text>
        {RECIPES.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} C={C} />
        ))}

        <View style={[styles.disclaimer, { backgroundColor: C.backgroundSecondary, borderColor: C.border }]}>
          <Ionicons name="information-circle-outline" size={16} color={C.textMuted} />
          <Text style={[styles.disclaimerText, { color: C.textMuted, fontFamily: "Inter_400Regular" }]}>
            Always consult your doctor or registered dietitian before making significant dietary changes, especially if you have a medical condition or take medications.
          </Text>
        </View>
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
  pageSubtitle: { fontSize: 15, marginBottom: 24 },
  sectionLabel: { fontSize: 11, letterSpacing: 1.5, marginBottom: 12 },
  tipCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  tipIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  tipBody: { flex: 1, gap: 3 },
  tipSpecialist: { fontSize: 11, letterSpacing: 0.5 },
  tipTitle: { fontSize: 15 },
  tipText: { fontSize: 14, lineHeight: 20, marginTop: 2 },
  recipeCard: { borderRadius: 18, borderWidth: 1, padding: 16, marginBottom: 12 },
  recipeHeader: { flexDirection: "row", alignItems: "center", gap: 14 },
  recipeIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  recipeMeta: { flex: 1, gap: 6 },
  recipeTitle: { fontSize: 16 },
  recipeTags: { flexDirection: "row", gap: 8 },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  tagText: { fontSize: 12 },
  recipeBody: { marginTop: 0 },
  divider: { height: 1, marginVertical: 14 },
  whyBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  whyText: { fontSize: 13, lineHeight: 19, flex: 1 },
  subheading: { fontSize: 13, letterSpacing: 0.3, marginBottom: 8 },
  ingredientRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 6 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  ingredientText: { fontSize: 14, flex: 1 },
  stepRow: { flexDirection: "row", alignItems: "flex-start", gap: 12, marginBottom: 10 },
  stepNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 1,
  },
  stepNumText: { fontSize: 12, color: "#fff" },
  stepText: { fontSize: 14, lineHeight: 20, flex: 1 },
  disclaimer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 8,
  },
  disclaimerText: { fontSize: 12, lineHeight: 18, flex: 1 },
});
