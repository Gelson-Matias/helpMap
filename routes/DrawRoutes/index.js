import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer'
import React from 'react'
import { View,Text } from 'react-native'
import {FotoUser} from './style'
import {Feather,FontAwesome5,MaterialIcons,FontAwesome,AntDesign} from "@expo/vector-icons";

export default function DrawNav(props) {
  return (
    <View style={{flex:1}}>
        <DrawerContentScrollView {...props}
        contentContainerStyle={{backgroundColor:'#5468FF'}}

        >
            <View style={{flex:1}}>
                <View style={{padding:15}}>
                    <FotoUser>
                    <FontAwesome5 name="user" size={35} color="#5468FF" />
                    </FotoUser>
                </View>
                <View style={{paddingLeft:15, paddingBottom:20}}>
                    <Text style={{color:'white'}}>Gelson Matias</Text>
                </View>
            </View>

            <View style={{backgroundColor:'#ffffff',paddingTop:20}}>
                <DrawerItemList {...props}/>
            </View>
                
        </DrawerContentScrollView>
        <View style={{padding:20, borderTopWidth:1, borderTopColor:'#ccc'}}>
            <Text style={{fontSize:17}}>Sair <AntDesign  name="login" size={18} color="black" /> </Text>
            <Text style={{fontSize:17}}>Login  <AntDesign  name="login" size={18} color="black" /></Text>
        </View>
        
    </View>
  )
}
