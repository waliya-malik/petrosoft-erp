import { LinearGradient } from "expo-linear-gradient";
import {
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function LoginScreen() {
  return (
    <ImageBackground
      source={require("../../assets/images/image112233.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <LinearGradient
        colors={[
          "rgba(255,255,255,0.15)",
          "rgba(255,255,255,0.45)",
          "rgba(255,255,255,0.95)",
        ]}
        style={styles.overlay}
      >
        <SafeAreaView style={styles.container}>
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>⛽</Text>

            <Text style={styles.title}>
              PetroSoft ERP
            </Text>

            <Text style={styles.subtitle}>
              Smart Petrol Pump Management
            </Text>
          </View>

          <View style={styles.card}></View>

        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  background:{
    flex:1
  },

  overlay:{
    flex:1,
    justifyContent:"flex-end"
  },

  container:{
    flex:1,
    justifyContent:"flex-end"
  },

  logoContainer:{
    alignItems:"center",
    marginBottom:40
  },

  logo:{
    fontSize:65
  },

  title:{
    fontSize:34,
    fontWeight:"700",
    color:"#2E5E56",
    marginTop:10
  },

  subtitle:{
    color:"#666",
    marginTop:6,
    fontSize:16
  },

  card:{
    height:470,
    backgroundColor:"#FAF7F2",
    borderTopLeftRadius:45,
    borderTopRightRadius:45,

    shadowColor:"#000",

    shadowOpacity:0.25,

    shadowRadius:15,

    elevation:12,

    padding:25
  }

});