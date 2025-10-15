import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import AuthenticationScreen from './AuthenticationScreen';
const WelcomeScreen = () => {
const navigation = useNavigation<any>();
    
  return (
    <View style={styles.screen}>
    
      <View style={styles.header}>
        <Image
          source={require('../assets/fruit.png')}
          style={styles.smallFruit}
        />
        <Image
          source={require('../assets/basket.png')}
          style={styles.basket}
        />
      </View>

     
      <View style={styles.bottomSection}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Get The Freshest Fruit Combo</Text>
          <Text style={styles.subtitle}>
            We deliver the best and freshest fruits in town. Order for a combo today!
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Authentication')}>
          <Text style={styles.buttonText}>
           Let's Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFA451',
  },

  // 🔶 Top orange background
  header: {
    position: 'relative',
    width: '100%',
    height: 470,
    backgroundColor: '#FFA451',
  },
  smallFruit: {
    position: 'absolute',
    top: 120,
    left: 280,
    width: 55,
    height: 38,
  },
  basket: {
    position: 'absolute',
    top: 155,
    left: 40,
    width: 300,
    height: 260,
    resizeMode: 'contain',
  },

 
  bottomSection: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingHorizontal: 25,
    paddingVertical: 40,
    alignItems: 'center',
  },

  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#27214D',
    textAlign: 'center',
    marginBottom: 10,
    fontFamily: 'Brandon Grotesque',
  },
  subtitle: {
    fontSize: 15,
    color: '#5D577E',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
    fontFamily: 'Brandon Grotesque',
  },

  // 🟠 Button
  button: {
    backgroundColor: '#FFA451',
    borderRadius: 16,
    width: '90%',
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000', 
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
    fontFamily: 'Brandon Grotesque',
  },
});
