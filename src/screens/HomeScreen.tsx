import { StyleSheet, Text, TextInput, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import Header from '../components/Header'
import RecommendedCombo from '../components/RecommendedCombo'
import HottestCombo from '../components/HottestCombo'

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Header/>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.text}>Hello Adem, what fruit salad combo do you want today?</Text>
        {/*search bar and the filters*/}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Image 
              source={require('../assets/search.png')}
              style={styles.searchIcon} 
            />
            <TextInput 
              style={styles.input}
              placeholder="Search for fruit salad combos"
              placeholderTextColor="#C2BDBD"
            />
          </View>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
            <View style={styles.filterIconTop} />
            <View style={styles.filterIconBottom} />
          </TouchableOpacity>
        </View>
        
        <RecommendedCombo />
        
        <HottestCombo />
      </ScrollView>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container:{
    backgroundColor:'#fff',
    position:'relative',
    borderRadius:10,
    marginTop:20,
  },
  text:{
    fontSize:17,
    width:257,
    height:60,
    marginTop:5,
    marginLeft:24,
    fontWeight: '500',
    color: '#27214D',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginLeft: 24,
    marginRight: 24,
  },
  searchWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F9',
    borderRadius: 15,
    paddingHorizontal: 16,
    height: 56,
    marginRight: 12,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: '#27214D',
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#27214D',
    padding: 0,
  },
  filterButton: {
    width: 24,
    height: 24,
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  filterIconTop: {
    width: 24,
    height: 2,
    backgroundColor: '#27214D',
    borderRadius: 1,
  },
  filterIconBottom: {
    width: 24,
    height: 2,
    backgroundColor: '#27214D',
    borderRadius: 1,
  },
})