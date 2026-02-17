import { StyleSheet, Text, View, useColorScheme} from "react-native";
import { Link } from "expo-router";
import ThemedCard from "./components/ThemedCard";
import ThemedView from "./components/ThemedView";
import ThemedText from "./components/ThemedText";
import Colors from "./constants/Colors";

export default function About() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <ThemedView style={styles.container}>
        <ThemedText style={styles.title}>About Page</ThemedText>
      
      <ThemedCard style= {styles.card}>
      <Link href="/" style={[{color: theme.text, borderBottomColor: theme.text}, styles.link]}>
      <ThemedText>
        Back Home
      </ThemedText>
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
  card:{
    marginTop: 5,
    borderRadius: 100,
    padding: 12,
  }
});