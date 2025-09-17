
import React from 'react'
import { View, Text, TouchableHighlight,StyleSheet } from 'react-native'
import MapView from 'react-native-maps';
import {Feather,FontAwesome,MaterialIcons,FontAwesome5} from "@expo/vector-icons";
import {ButtonTouchableHighlight} from './style'



export default function Map() {
  const location=()=>{
    console.log('Teste002');
  }
  return (
  <View style={styles.container}>
      <View  style={styles.container}>
          <MapView
          style={styles.map}  />
      </View>
      <View  >
          <ButtonTouchableHighlight onPress={()=>location()}  style={{elevation:8}}>
          <FontAwesome name="map-pin" size={27} color="#ffffff" />
          </ButtonTouchableHighlight>
      </View>
     
  
  </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
  map: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});



