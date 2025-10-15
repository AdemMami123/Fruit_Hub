import { StyleSheet, Text, View, Image } from 'react-native'
import React, { useEffect } from 'react'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

type RootStackParamList = {
  Splash: undefined;
  Welcome: undefined;
};

type SplashScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
};

const SplashScreen = ({ navigation }: SplashScreenProps) => {
  useEffect(() => {
    // Navigate to Welcome screen after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 3000);

    // Cleanup timer on component unmount
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={{alignItems:'center',justifyContent:'center'}}>
        <Image source={require('../assets/group.png')}/>
        <View style={styles.textContainer}>
        <Text style={styles.text}>Fruit Hub</Text>
        </View>
      </View>
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffffff',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection:'column'
      
    },
    textContainer:{
        backgroundColor:'#FFA451',
        borderRadius:20,
        width:150,
        height:45,
        
    },
    text:{
        fontSize:20,
        fontFamily:'Bad Script-Regular',
        fontStyle:'italic',
        fontWeight:'300',
        color:'#ffffff',
        textAlign:'center',
        marginTop:10
    }
})