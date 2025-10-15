import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

type RootStackParamList = {
    Home: undefined;
    ProductDetail: {
        name: string;
        price: number;
        image: any;
    };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HottestCombo = () => {
    const navigation = useNavigation<NavigationProp>();
    const [selectedTab, setSelectedTab] = useState('Hottest')

    const tabs = ['Hottest', 'Popular', 'New combo', 'Top']

    const allItems = {
        Hottest: [
            {
                id: 1,
                name: 'Quinoa fruit salad',
                price: 10000,
                image: require('../assets/food1.png'),
            },
            {
                id: 2,
                name: 'Tropical fruit salad',
                price: 10000,
                image: require('../assets/food2.png'),
            },
            {
                id: 3,
                name: 'Melon fruit salad',
                price: 10000,
                image: require('../assets/food1.png'),
            }
        ],
        Popular: [
            {
                id: 4,
                name: 'Berry blend salad',
                price: 12000,
                image: require('../assets/food2.png'),
            },
            {
                id: 5,
                name: 'Citrus mix salad',
                price: 9000,
                image: require('../assets/food1.png'),
            },
            {
                id: 6,
                name: 'Exotic fruit salad',
                price: 15000,
                image: require('../assets/food2.png'),
            }
        ],
        'New combo': [
            {
                id: 7,
                name: 'Dragon fruit mix',
                price: 11000,
                image: require('../assets/food1.png'),
            },
            {
                id: 8,
                name: 'Kiwi delight salad',
                price: 13000,
                image: require('../assets/food2.png'),
            },
            {
                id: 9,
                name: 'Passion combo',
                price: 14000,
                image: require('../assets/food1.png'),
            }
        ],
        Top: [
            {
                id: 10,
                name: 'Premium fruit salad',
                price: 18000,
                image: require('../assets/food2.png'),
            },
            {
                id: 11,
                name: 'Deluxe combo',
                price: 20000,
                image: require('../assets/food1.png'),
            },
            {
                id: 12,
                name: 'Ultimate mix',
                price: 25000,
                image: require('../assets/food2.png'),
            }
        ]
    }

    const currentItems = allItems[selectedTab as keyof typeof allItems]

    return (
        <View style={styles.container}>
            <View style={styles.tabsContainer}>
                {tabs.map((tab) => (
                    <TouchableOpacity 
                        key={tab}
                        onPress={() => setSelectedTab(tab)}
                        activeOpacity={0.7}
                    >
                        <Text style={[
                            styles.tabText,
                            selectedTab === tab && styles.tabTextActive
                        ]}>
                            {tab}
                        </Text>
                        {selectedTab === tab && <View style={styles.tabIndicator} />}
                    </TouchableOpacity>
                ))}
            </View>
            
            <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {currentItems.map((item) => (
                    <TouchableOpacity 
                        key={item.id} 
                        style={styles.card}
                        activeOpacity={0.8}
                        onPress={() => navigation.navigate('ProductDetail', {
                            name: item.name,
                            price: item.price,
                            image: item.image
                        })}
                    >
                        <TouchableOpacity style={styles.heartButton} activeOpacity={0.7}>
                            <Text style={styles.heartIcon}>♡</Text>
                        </TouchableOpacity>
                        
                        <Image source={item.image} style={styles.image} />
                        
                        <Text style={styles.comboName}>{item.name}</Text>
                        
                        <View style={styles.priceContainer}>
                            <Text style={styles.currency}>₦</Text>
                            <Text style={styles.price}>{item.price.toLocaleString()}</Text>
                            
                            <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
                                <Text style={styles.addIcon}>+</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    )
}

export default HottestCombo

const styles = StyleSheet.create({
    container: {
        marginTop: 32,
        marginBottom: 24,
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingLeft: 24,
        marginBottom: 20,
        gap: 24,
    },
    tabText: {
        fontSize: 20,
        fontWeight: '400',
        color: '#938DB5',
        paddingBottom: 8,
    },
    tabTextActive: {
        fontWeight: '500',
        color: '#27214D',
    },
    tabIndicator: {
        height: 3,
        backgroundColor: '#FFA451',
        borderRadius: 2,
        marginTop: 4,
    },
    scrollContent: {
        paddingLeft: 24,
        paddingRight: 24,
    },
    card: {
        width: 152,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginRight: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    heartButton: {
        position: 'absolute',
        top: 12,
        right: 12,
        zIndex: 1,
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    heartIcon: {
        fontSize: 20,
        color: '#FFA451',
    },
    image: {
        width: 120,
        height: 120,
        alignSelf: 'center',
        marginBottom: 8,
    },
    comboName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#27214D',
        marginBottom: 8,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    currency: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFA451',
    },
    price: {
        fontSize: 16,
        fontWeight: '500',
        color: '#FFA451',
        marginLeft: 4,
        flex: 1,
    },
    addButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#FFF9F0',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFA451',
    },
    addIcon: {
        fontSize: 18,
        color: '#FFA451',
        fontWeight: '500',
    },
})
