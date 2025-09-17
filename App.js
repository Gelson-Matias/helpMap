import 'react-native-gesture-handler';
import Routes from "./routes";
import createTbUser from './app/model/UserTb';
import createTbSell from './app/model/SellTb';
import  createTbClinte  from "./app/model/client";
import { Aside, Body, ButtonLogin, ButtonWhatApp, DivButton, DivHeader, DivInput, Header, InputText, Label, ViewFormLoginf } from './resource/views/login/styleLogin';
import { useEffect, useState } from 'react';
import { Button, ScrollView, Text, TouchableHighlight, View } from 'react-native';
import { FontAwesome,AntDesign  } from '@expo/vector-icons';
import { StatusBar } from 'react-native';

// createTbClinte.createTB();
// createTbUser.createTB()
// createTbSell.createTB()
// createTbClinte.ExploInserClienteTB()
// createTbUser.ExploInserUserTB()

export default function App() {
  const [login,setLogin]=useState(true)
  useEffect(()=>{
    // setLogin(false)
  },[setLogin])
  const checkLogin=()=>{
    setLogin(false)
    // console.log(1230);
  }
  
  return (
      <View style={{flex:1}}>
       
        {login ?
       
          <Body>
              <Header>
                <DivHeader>
                <Text style={{fontSize: 30, color:'white'}}>Entrar no Sistema</Text>
                </DivHeader>
              </Header>
              <ViewFormLoginf>
                  <DivInput>
                    <Label>Nº telefone</Label>
                      <InputText
                        placeholder='Digite nº de telefone'
                        keyboardType='numeric'
                    />
                  </DivInput>
                  <DivInput>
                  <Label>Senha</Label>
                      <InputText
                     placeholder='Digite a sua senha'
                      secureTextEntry={true}
                    />
                  </DivInput>
                <DivButton style={{paddingTop:15}}>
                    <ButtonLogin onPress={checkLogin}>
                      <View style={{flexDirection:'row'}}>
                        <Text style={{color:'white', fontSize:19}}>Entrar </Text>
                        <AntDesign style={{paddingTop:3}} name="login" size={22} color="white" />
                      </View>
                    </ButtonLogin>
                </DivButton>
                <DivButton >
                  <ButtonWhatApp>
                    <View style={{flexDirection:'row'}}>
                      <Text style={{color:'white', fontSize:19}}>Suporte WhatsApp </Text>
                      <FontAwesome style={{paddingTop:3}} name="whatsapp" size={22} color="white" />
                    </View>
                  </ButtonWhatApp>
                </DivButton>
                <Aside>
                  <Text style={{fontSize:17, fontWeight:'100', color:'white', opacity:0.6}}>Gestão na palma da mão</Text>
                  {/* <Text>Login</Text>
                  <Text>Login</Text> */}
                </Aside>
                </ViewFormLoginf>
                <StatusBar
                  animated={true}
                  backgroundColor="#00131A"
                />
            </Body>
            :    <Routes/>
            }
            </View>
       
  )
}