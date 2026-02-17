import { StyleSheet, Text, useColorScheme } from "react-native";
import { Link } from "expo-router";
import ThemedCard from "./components/ThemedCard";
import ThemedView from "./components/ThemedView";
import Colors from "./constants/Colors";
import ThemedText from "./components/ThemedText";

export default function Contact() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;
  return (
    <ThemedView style={styles.container}>
        <ThemedText style={styles.title}>Contact Page</ThemedText>
      
      <ThemedCard style = {styles.card}>
      <Link href="/" style={[{color: theme.text, borderBottomColor: theme.text}, styles.link]}>
        Back Home
      </Link>
      </ThemedCard>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  link: {
    marginTop: 5,
    borderBottomWidth: 1,
  },
  card: {
    marginTop: 5,
    borderRadius: 100,
    padding: 12,
  }
});