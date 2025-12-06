import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from"../screens/HomeScreen";
import MenuScreen from"../screens/MenuScreen";
import DetailsScreen from"../screens/DetailsScreen";
import CartScreen from"../screens/CartScreen";
import CheckoutScreen from"../screens/CheckoutScreen";

const Stack=createNativeStackNavigator();

export default function StackNavigator(){
   return (
<NavigationContainer>
<Stack.Navigator screenOptions={{ headerShown: true }}>
<Stack.Screen name="Home" component={HomeScreen} />
<Stack.Screen name="Menu" component={MenuScreen} />
<Stack.Screen name="Details" component={DetailsScreen} />
<Stack.Screen name="Cart" component={CartScreen} />
<Stack.Screen name="Checkout" component={CheckoutScreen} />
</Stack.Navigator>
</NavigationContainer>
);
}
