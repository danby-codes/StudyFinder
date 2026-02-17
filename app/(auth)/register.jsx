import { StyleSheet, Text, useColorScheme } from "react-native";
import { Link } from "expo-router";
//themed components
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import ThemedCard from '../components/ThemedCard'
import Colors from '../constants/Colors'
import Spacer from '../components/Spacer'

const Register = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <ThemedView style={styles.container}>

    <Spacer />
    <ThemedText title={true} style={styles.title}>
        Register an Account
    </ThemedText>
    <Spacer height={100}/>
    <ThemedCard style={[{color: theme.iconColor}, styles.card]}>

    <Link href="/login">
    <ThemedText style={{ textAlign:"center"}}>Login</ThemedText>
    </Link>

    </ThemedCard>

    </ThemedView>
  ) 
}

export default Register

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
    },
    title:{
        textAlign: "center",
        fontSize: 18,
        marginBottom:30,
        fontWeight: "bold"
    }
})