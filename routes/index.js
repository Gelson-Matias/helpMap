import React, { useEffect, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native';
import StackRouteLogin from './StackRoutes/stack.route.login';
import DrawerRoute from './DrawRoutes/drawer.route';
import { StatusBar, Text, View } from 'react-native';
import SplashScreen from '../resource/views/SplashScreen';
export default function Routes() {
  const [splashTela,setSplash]=useState(true)
  useEffect(()=>{
    setTimeout(() => {
      setSplash(false)
    }, 1000); // 2 segundos

    // return () => clearTimeout(timer);
  },[setSplash])
  
  return (
    
    <NavigationContainer>
      <StatusBar
        animated={true}
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      { splashTela ? 
       <SplashScreen/>      
      :
        <DrawerRoute/>
      }
     
      
    </NavigationContainer>  
  )
}