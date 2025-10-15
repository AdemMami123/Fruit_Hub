import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';





const AuthenticationScreen = () => {
    const navigation = useNavigation<any>();
    
  return (
    <View style={styles.screen}>
      {/* Upper half - Image Section */}
      <View style={styles.imageContainer}>
        <Image
          source={require('../assets/fruit2.png')}
          style={styles.fruitImage}
        />
        <View style={styles.basketWrapper}>
          <Image
            source={require('../assets/basket2.png')}
            style={styles.basketImage}
          />
          <Image
            source={require('../assets/shadow.png')}
            style={styles.shadowImage}
          />
        </View>
      </View>

      {/* Lower half - Form Section */}
      <View style={styles.formContainer}>
        <Text style={styles.label}>What is your name?</Text>
        <TextInput
          placeholder="Your Name"
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={()=>navigation.navigate('Home')}>
          <Text style={styles.buttonText}>Start Ordering</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AuthenticationScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  imageContainer: {
    backgroundColor: '#FFA451',
    width: '100%',
    height: 469,
    overflow: 'hidden',
  },
  fruitImage: {
    position: 'absolute',
    top: 120,
    left: 280,
    width: 55,
    height: 38,
  },
  basketWrapper: {
    position: 'relative',
    width: '100%',
    height: 400,
  },
  basketImage: {
    position: 'absolute',
    top: 155,
    left: 40,
    width: 300,
    height: 260,
  },
  shadowImage: {
    position: 'absolute',
    top: 400,
    left: 70,
    width: 260,
    height: 40,
    opacity: 0.5,
    resizeMode: 'stretch',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 40,
    backgroundColor: '#FFF',
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#333',
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 30,
    backgroundColor: '#F9F9F9',
  },
  button: {
    backgroundColor: '#FFA451',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
