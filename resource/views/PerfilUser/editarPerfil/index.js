import { View, Text, TouchableHighlight, ScrollView, RefreshControl } from 'react-native'
import React, { useState } from 'react'
import axios from 'axios';
import db from '../../../../config/database';
import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';
import { Aside, Body, ButtonCadatro, ButtonLogin, ButtonWhatApp, DivButton, DivHeader, DivInput, Header, InputText, Label, ViewFormLoginf } from './style'
import { FontAwesome5,AntDesign  } from '@expo/vector-icons';

export default function CarregarCliente() {
  const [reflush, setReflush]=useState(false);
  const carregar=()=>{
    // http://10.242.52.57 or 192.168.1.136:301
    setReflush(true);
   
  }
  return (
    <View style={{flex:1}}>
      <ScrollView
         refreshControl={
          <RefreshControl refreshing={reflush} />
        }
      >
      <View style={{backgroundColor:'#cae4fe', borderRadius:5,padding:20, paddingLeft:10, paddingRight:10}}>
        <View style={{flex:1,flexDirection:'row', justifyContent:'space-between',flexWrap:'wrap'}}>
              <View><Text style={{fontWeight:'500'}}>UANTIDADE DE ENCONTRADOS ENCONTRADOS: 1 ENCONTRADOS(s)</Text></View>
              <View><Text>Data 2023-12-22</Text></View>
          </View>
          <View style={{flexDirection:'column'}}> 
              <Text>Informação 1</Text>
              <Text>Informação</Text>
          </View>
          <View style={{paddingTop:15}}>
            <Text style={{margin:0, padding:0, color:'#00000080',fontSize:12}}>Pode carregar os dados</Text>
          </View>
        </View>
        <AlertNotificationRoot>
          
        </AlertNotificationRoot>

      <ViewFormLoginf >
                  <DivInput>
                    <Label>Nome Completo</Label>
                      <InputText
                        // placeholder='Digite o nome completo'
                        keyboardType='numeric'
                    />
                  </DivInput>
                  <DivInput>
                  <Label>Nº telefone</Label>
                      <InputText
                    //  placeholder='Digite nº de telefone'
                      secureTextEntry={true}
                    />
                  </DivInput>
                  <DivInput>
                  <Label>Senha</Label>
                      <InputText
                    //  placeholder='Digite a sua senha'
                      secureTextEntry={true}
                    />
                  </DivInput>
                  <DivInput>
                  <Label>Confirmar senha</Label>
                      <InputText
                    //  placeholder='Confirma a sua senha nova'
                      secureTextEntry={true}
                    />
                  </DivInput>
                <DivButton>
                    <ButtonCadatro>
                      <View style={{flexDirection:'row'}}>
                        <Text style={{color:'white', fontSize:20}}>Cadastrar </Text>
                        <AntDesign style={{paddingTop:3}} name="checkcircle" size={20} color="white" />
                      </View>
                    </ButtonCadatro>
                </DivButton>
          </ViewFormLoginf>
      </ScrollView>
  </View>
  )
}