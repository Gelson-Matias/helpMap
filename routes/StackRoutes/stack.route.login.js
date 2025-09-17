import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from '../../resource/views/login';

export default function StackRouteLogin() {
  const Stack =createNativeStackNavigator()
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="login"
        options={{
          headerShown:false
        }}
        component={Login}
      />
    </Stack.Navigator>
  )
}