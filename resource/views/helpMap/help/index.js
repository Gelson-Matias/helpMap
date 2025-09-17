import { View, Text, TouchableHighlight, ScrollView } from 'react-native'
import React from 'react'
import axios from 'axios'
import {ButtonTouchableHighlight,ButtonToucha} from './style'
import {Feather,FontAwesome,MaterialIcons} from "@expo/vector-icons";
import { Dimensions } from 'react-native';
import { StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');
const sizee = width * 0.1; // 20% da largura da tela

export default function Help() {
  const closeAccount=()=>{
  console.log(123);
  }
  return (
    <View>
      <ScrollView>
        <View style={{flex:1}}>
          <View style={{backgroundColor:'#cae4fe',borderTopRightRadius:5, borderTopLeftRadius:5 ,padding:20, paddingLeft:10, paddingRight:10}}>
            <View style={{paddingTop:2}}>
              <View style={{flex:1,justifyContent:'center',alignItems:'center'}}> 
              <ButtonTouchableHighlight onPress={()=>closeAccount()} >
                  <Text style={{color:'white', fontSize:23}}><FontAwesome name="home" size={30} color="white" /> ME AJUDA</Text>
                </ButtonTouchableHighlight>
              </View>
            </View>
            <View style={{flex:1,flexDirection:'row', justifyContent:'space-between',flexWrap:'wrap'}}>
              <Text>Informação 1</Text>
              <View><Text>Data: 2023-12-22</Text></View>
              <View><Text style={{fontWeight:'500'}}>UANTIDADE DE PRODUTOS ENCONTRADOS:</Text></View>
              <Text style={{margin:0, padding:0, color:'#00000080',fontSize:12}}>Pode fazer o fechamento de conta desta data</Text>
            </View>
          </View>
          <View style={{flex:1,backgroundColor:'#343a40', justifyContent:'center',borderBottomLeftRadius:5 ,borderBottomRightRadius:5,padding:5,alignItems:'center',}}>
            <Text style={{ color:'white', fontSize:17}}>Eles podem te ajudar</Text>
          </View>

          <View style={{flex:1,flexDirection:'row',flexWrap:'wrap'}}>

              <View style={style.viewBox}>
                <View style={style.box}>
                <View style={{paddingTop:2}}>
                  <View style={{flex:1,justifyContent:'center',alignItems:'center'}}> 
                  <ButtonToucha onPress={()=>closeAccount()} >
                      <Text style={{color:'white', fontSize:23}}><Feather name="user" size={30} color="white" /> ME AJUDA</Text>
                    </ButtonToucha>
                  </View>
                </View>
                  <View style={style.viewTexBox}>
                    <Text>Informação 1</Text>
                    <View><Text>Data: 2023-12-22</Text></View>
                    <View><Text style={{fontWeight:'500'}}>UANTIDADE DE :</Text></View>
                    <Text style={style.TexBox01}>Pode fazer o fechamento de conta desta data</Text>
                  </View>
                </View>
              </View>




              <View style={style.viewBox}>
                <View style={style.box}>
                <View style={{paddingTop:2}}>
                  <View style={{flex:1,justifyContent:'center',alignItems:'center'}}> 
                  <ButtonToucha onPress={()=>closeAccount()} >
                      <Text style={{color:'white', fontSize:23}}><FontAwesome name="phone" size={30} color="white" /> ME AJUDA</Text>
                    </ButtonToucha>
                  </View>
                </View>
                  <View style={style.viewTexBox}>
                    <Text>Informação 1</Text>
                    <View><Text>Data: 2023-12-22</Text></View>
                    <View><Text style={{fontWeight:'500'}}>UANTIDADE DE :</Text></View>
                    <Text style={style.TexBox01}>Pode fazer o fechamento de conta desta data</Text>
                  </View>
                </View>
              </View>

          </View>
        </View>
      </ScrollView>
      
    </View>
  )
}
const style=StyleSheet.create({
  box:{
      backgroundColor:'#cae4fe',
      borderRadius:5,
      padding:20,
      paddingLeft:10, 
      paddingRight:10,
      
  },
  viewTexBox:{
    flex:1,
    flexDirection:'row', 
    justifyContent:'space-between',
    flexWrap:'wrap'
  },
  TexBox01:{
    margin:0, 
    padding:0, 
    color:'#00000080',
    fontSize:12
  },
  viewBox:{
    padding:5,
    paddingTop:7,
    width:'50%'
  }
  
  
})