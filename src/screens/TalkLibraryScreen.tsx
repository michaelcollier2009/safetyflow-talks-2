import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "TalkLibrary">;

interface TalkTemplate {
  id: string;
  category: string;
  title: string;
  description: string;
}

const MOCK_TALKS: TalkTemplate[] = [
  {
    id: "fall-protection",
    category: "Fall Protection",
    title: "Fall Protection – Elevated Work",
    description: "Harnesses, anchors, and safe access at heights.",
  },
  {
    id: "ladders",
    category: "Ladders",
    title: "Ladder Safety & Housekeeping",
    description:
      "3-point contact, proper setup, and keeping access routes clear.",
  },
  {
    id: "trenching",
    category: "Trenching & Excavation",
    title: "Trenching – Sloping, Shoring, Shielding",
    description: "Soil types, access/egress, and protecting workers.",
  },
];

export const TalkLibraryScreen: React.FC<Props> = ({ navigation }) => {
  const handleUseTalk = (talk: TalkTemplate) => {
    navigation.navigate("NewMeeting");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Talk Library</Text>
      <Text style={styles.subheading}>
        Seed talks. We&apos;ll later load these from Firestore and wire your
        full 52-week library.
      </Text>

      <FlatList
        data={MOCK_TALKS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 24, paddingTop: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => handleUseTalk(item)}
          >
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.link}>Use this talk →</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  heading: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "600",
  },
  subheading: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 4,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1f2937",
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#020617",
  },
  category: {
    color: "#0ea5e9",
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: {
    marginTop: 4,
    color: "#e5e7eb",
    fontSize: 14,
    fontWeight: "500",
  },
  description: {
    marginTop: 4,
    color: "#94a3b8",
    fontSize: 12,
  },
  link: {
    marginTop: 6,
    color: "#a5b4fc",
    fontSize: 12,
    fontWeight: "500",
  },
});
