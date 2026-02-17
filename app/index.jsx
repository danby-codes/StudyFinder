import { StyleSheet, Text, useColorScheme } from "react-native";
import { Link } from "expo-router";

import Colors from "./constants/Colors";
import ThemedView from "./components/ThemedView";
import ThemedLogo from "./components/ThemedLogo";
import Spacer from "./components/Spacer";
import ThemedCard from "./components/ThemedCard";
import ThemedText from "./components/ThemedText";

const Home = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <ThemedView style={styles.container}>
      <ThemedLogo style={styles.img} />

      <ThemedText style={styles.title}>Velkommen til StudyBergen</ThemedText>

      <Spacer />
      <Text style={{ color: theme.text }}> Der du finner ditt neste arbeidssted</Text>
      <Spacer />

      <ThemedCard style={[{color: theme.iconColor}, styles.card]}>
      <Link href="/login">
      <ThemedText>
        Login Page
      </ThemedText>
      </Link>
      </ThemedCard>

      <Spacer />

      <ThemedCard style={[{color: theme.iconColor}, styles.card]}>
      <Link href="/register" style={{color: theme.text}}>
      Register Page
      </Link>
      </ThemedCard>
      </ThemedView>
    );
  }

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    padding: 12,
    borderRadius: 100,
    marginTop: 5,
  },
  img: {
    marginVertical: 20,
    width: 300,
    height: 200,
  },
  link: {
    marginVertical: 10,
    borderBottomWidth: 1,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
  }
});