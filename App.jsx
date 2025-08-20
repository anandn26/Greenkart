import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { CartProvider } from './src/Screens/CartContext';

import Logo from './src/Screens/Logo';
import LoginScreen from './src/Screens/LoginScreen';
import HomeScreen from './src/Screens/HomeScreen';
import ScanScreen from './src/Screens/ScanScreen';

import AddToCart from './src/Screens/AddToCart';
import Category from './src/Screens/Category';
import PlantList from './src/Screens/PlantList';
import PlantDetail from './src/Screens/PlantDetail';
import Profile from './src/Screens/Profile';
import SearchScreen from './src/Screens/SearchScreen';
import PaymentScreen from './src/Screens/PaymentScreen';
import MyOrders from './src/Screens/MyOrders';
import Notification from './src/Screens/Notification';
import SellerPolicies from './src/Screens/SellerPolicies';
import ContactUs from './src/Screens/ContactUs';
import Wishlist from './src/Screens/Wishlist';
import Faqs from './src/Screens/Faqs';
import Edit from './src/Screens/Edit';
import ForgotPass from './src/Screens/ForgotPass';
import TipsSection from './src/Screens/TipsSection';



const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const CustomScanButton = ({ children, onPress }) => (
  <TouchableOpacity
    style={{
      top: -30,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#43a047',
      width: 70,
      height: 70,
      borderRadius: 35,
      shadowColor: '#000',
      shadowOpacity: 0.4,
      shadowOffset: { width: 0, height: 6 },
      shadowRadius: 6,
      elevation: 10,
      borderWidth: 4,
      borderColor: '#fff',
    }}
    onPress={onPress}
  >
    {children}
  </TouchableOpacity>
);

const BottomTabs = () => {
  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => {
            let iconName;
            let iconFillName;

            switch (route.name) {
              case 'Home':
                iconName = 'home-outline';
                iconFillName = 'home';
                break;
              case 'Search':
                iconName = 'search-outline';
                iconFillName = 'search';
                break;
              case 'Scan':
                iconName = 'camera-outline';
                iconFillName = 'camera';
                break;
              case 'Cart':
                iconName = 'cart-outline';
                iconFillName = 'cart';
                break;
              case 'Profile':
                iconName = 'person-outline';
                iconFillName = 'person';
                break;
              default:
                iconName = 'ellipse';
                iconFillName = 'ellipse';
            }

            const iconSize = route.name === 'Scan' ? 36 : 26;
            const iconColor = '#fff';
            const iconToShow = focused ? iconFillName : iconName;

            return (
              <Ionicons
                name={iconToShow}
                size={iconSize}
                color={iconColor}
                style={{ fontWeight: focused ? 'bold' : 'normal' }}
              />
            );
          },
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#ddd',
          headerShown: false,
          tabBarStyle: {
            height: 75,
            backgroundColor: '#1b5e20',
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            position: 'absolute',
            paddingBottom: 15,
            paddingTop: 15,
            shadowColor: '#000',
            shadowOpacity: 0.5,
            shadowOffset: { width: 0, height: -4 },
            shadowRadius: 12,
            elevation: 20,
          },
          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: '700',
            marginBottom: 5,
            color: 'white',
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Search" component={SearchScreen} />
        <Tab.Screen
          name="Scan"
          component={ScanScreen}
          options={{
            tabBarButton: (props) => <CustomScanButton {...props} />,
            tabBarLabel: '',
          }}
        />
        <Tab.Screen name="Cart" component={AddToCart} />
        <Tab.Screen name="Profile" component={Profile} />
      </Tab.Navigator>
    </View>
  );
};

const App = () => {
  return (
    <View style={styles.appContainer}>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Logo"
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="Logo" component={Logo} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="BottomTabs" component={BottomTabs} />

            <Stack.Screen name="Category" component={Category} />
            <Stack.Screen name="PlantList" component={PlantList} />
            <Stack.Screen name="PlantDetail" component={PlantDetail} />
            <Stack.Screen name="AddToCart" component={AddToCart} />
            <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
            <Stack.Screen name="MyOrders" component={MyOrders} />
            <Stack.Screen name="Notification" component={Notification} />
            <Stack.Screen name="SellerPolicies" component={SellerPolicies} />
            <Stack.Screen name="ContactUs" component={ContactUs} />
            <Stack.Screen name="Wishlist" component={Wishlist} />
            <Stack.Screen name="Faqs" component={Faqs} />
            <Stack.Screen name="EditProfile" component={Edit} />
            <Stack.Screen name="TipsSection" component={TipsSection} />
            <Stack.Screen name="ForgotPass" component={ForgotPass} />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </View>
  );
};

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
});

export default App;
