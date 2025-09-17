import { View, Text, TextInput, Button } from 'react-native'
import React, { useState } from 'react'
import { Body, Header, ViewFormLoginf,InputText,DivInput,Aside,DivButton,DivHeader,Label } from './styleLogin'

export default function Login(){
  const [login,setLogin]=useState(true)
  const checkLogin=()=>{
    setLogin(false)
    console.log(1234)
  }
  return (
      <Body>
          <Header>
          <DivHeader>
            <Text style={{fontSize: 23.1}}>Entrar no Sistema</Text>
            </DivHeader>
          </Header>
          <ViewFormLoginf>
              <DivInput>
                <Label>Nº telefone</Label>
                  <InputText
                    placeholder='Digite o número de telefone'
                    keyboardType='numeric'
                />
              </DivInput>
              <DivInput>
              <Label>Senha</Label>
                  <InputText
                  placeholder='Digite a senha'
                  secureTextEntry={true}
                />
              </DivInput>
            <DivButton>
              <Button title='Entrar' onPress={checkLogin}/>
            </DivButton>
            <Aside>
              {/* <Text>Login</Text>
              <Text>Login</Text>
              <Text>Login</Text> */}
            </Aside>
            </ViewFormLoginf>
        </Body>
  )
}