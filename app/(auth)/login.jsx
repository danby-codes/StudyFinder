import { StyleSheet, useColorScheme} from 'react-native'
import { Link } from 'expo-router'
//themed components
import ThemedView from '../components/ThemedView'
import ThemedText from '../components/ThemedText'
import Colors from '../constants/Colors'
import Spacer from '../components/Spacer'

const Login = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <ThemedView style={styles.container}>

    <Spacer />
    <ThemedText title={true} style={styles.title}>
        Login to Your Account
    </ThemedText>
    <Spacer height={100}/>

    <Link href="/register">
    <ThemedText style={{ textAlign:"center"}}>Register</ThemedText>
    </Link>

    </ThemedView>
  ) 
}

export default Login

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