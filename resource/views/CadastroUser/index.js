import { View, Text, TouchableHighlight, } from 'react-native'
import React from 'react'
import { Aside, Body, ButtonCadatro, ButtonLogin, ButtonWhatApp, DivButton, DivHeader, DivInput, Header, InputText, Label, ViewFormLoginf } from './style'
import { FontAwesome5,AntDesign  } from '@expo/vector-icons';
import { ScrollView } from 'react-native-gesture-handler';
export default function CadastroFuncionario() {
  return (
    
    <Body>
      <ScrollView>
              <Header>
                <DivHeader>
                  <Text style={{fontSize: 22, color:'#8f8c8c'}}>Cadastro de  <FontAwesome5 style={{paddingTop:-3}} name="user-plus" size={20} color="#8f8c8c" /></Text>
                 
                </DivHeader>
              </Header>
          <ViewFormLoginf>
                  <DivInput>
                    <Label>Nome Completo</Label>
                      <InputText
                        // placeholder='Digite o nome completo'
                        
                    />
                  </DivInput>
                  <DivInput>
                  <Label>Nº telefone</Label>
                      <InputText
                    //  placeholder='Digite nº de telefone'
                      secureTextEntry={true}
                      keyboardType='numeric'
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
    </Body>
    
  )
}