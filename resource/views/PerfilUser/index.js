import { View, Text, ScrollView, TextInput, TouchableHighlight, RefreshControl } from 'react-native'
import React, { useEffect, useState } from 'react'
import { FontAwesome5,AntDesign,MaterialCommunityIcons,FontAwesome,EvilIcons,SimpleLineIcons  } from '@expo/vector-icons';
import { Body, ButtonSearch, DivInput, Header, InputText, Label, Lista, ViewForm, Menu,Open,Close,TextNavButton,DivButtomSearch,ViewLista, ViewFoto, ViewNome, ViewEmpresa, ViewEstado, ViewListaDados} from './style';
import * as SQLite from 'expo-sqlite';
import db from '../../../config/database';
import CarregarCliente from './editarPerfil';
export default function PerfilUser() {
  const [searchUser, setSearchuser]=useState(undefined)
  const [lista, setLista]=useState([]);
  const [screen, setScreen]=useState(true);
  const [reflush, setReflush]=useState(false);
  let [showScreem,setShowScreem]=useState('white')
  let [hideScreem,setHideScreem]=useState('#1A91FF')
  let [colorTexto,setcolorTexto]=useState('#000000')
  let [defaultColorTexto,setdefaultColorTexto]=useState('#ADDBFF')
  function openScreen(dados){
    if (dados=="open") {
      console.log("123 - "+dados)
      setShowScreem('white')
      setHideScreem('#1A91FF')
      setScreen(true)
      setcolorTexto('#000000')
      setdefaultColorTexto('#ADDBFF')

    } else {
        console.log(dados)
        setShowScreem('#1A91FF')
        setHideScreem('white')
        setScreen(false)
        setcolorTexto('#ADDBFF')
        setdefaultColorTexto('#000000')
    }
  }
  useEffect(()=>{
    db.transaction(tx=>{
      tx.executeSql('SELECT * FROM Cliente order by name_cliente asc;',[],
      (txs, result)=>{
        setLista(result.rows._array)
        // console.log(result.rows)
        console.log(1234);
      },error=> console.log(error));
      })
  },[setLista])

  const onRefresh = React.useCallback(() => {
    console.log(251234);
    setReflush(true);
      db.transaction(tx=>{
        tx.executeSql('SELECT * FROM Cliente order by name_cliente asc;',[],
        (txs, result)=>{
          setLista(result.rows._array)
          console.log(result.rows)
        },error=> console.log(error));
        })
    setReflush(false);
  }, []);

  const CriarLista=()=>{
    return lista.map((item,index)=>{
        return(
          <View key={index}>
             <ViewLista>
               <ViewListaDados>
                  <View style={{flex:1, justifyContent:'center', alignItems:'center',paddingTop:5}}>
                    <ViewFoto>
                    <FontAwesome name="user" size={120} color="white" />
                    </ViewFoto>
                  </View>
                  
                  <ViewNome>
                    <Text>Nome: </Text>
                    <Text style={{fontWeight:'bold',color:'#007373',fontSize:15,textAlign:'center'}}>{item.name_cliente}</Text>
                  </ViewNome>
                  <ViewEmpresa>
                    <Text></Text>
                  </ViewEmpresa>
                </ViewListaDados>

                <ViewListaDados style={{marginTop:2}}>
                  <ViewEmpresa>
                    <Text>Nome: </Text>
                    <Text style={{fontWeight:'bold',color:'#007373',fontSize:15}}>{item.name_cliente}</Text>
                    <Text>Empresa</Text>
                  </ViewEmpresa>
                </ViewListaDados>
              </ViewLista>
            
          </View>
        )
    })
  } 
  
  return (
    <Body>
       <View style={{padding:10}}>
            <Menu>
                <View>
                    <Open style={{backgroundColor: showScreem,}} onPress={()=>openScreen('open')}><TextNavButton style={{color:colorTexto}}><FontAwesome5 name="user" size={24} color="#1A91FF" /> Seu Perfil</TextNavButton></Open>
                </View>
                <View>
                    <Close style={{backgroundColor: hideScreem}} onPress={()=>openScreen('close')}><TextNavButton style={{color:defaultColorTexto}}>
                      <FontAwesome5 name="user-edit" size={24} color="#1A91FF" /> Editar Perfil</TextNavButton></Close>
                </View>
            </Menu>
        </View>
      {screen ?
              <View style={{flex:1}}>
                <View style={{flex:1,paddingTop:5,paddingBottom:0 }}>
                  <ScrollView
                    refreshControl={
                      <RefreshControl refreshing={reflush}  onRefresh={onRefresh}/>
                    }
                  >
                    <View style={{flex:1,padding:5}}> 
                      {CriarLista()}
                      
                    </View>
                  </ScrollView>
                </View>
            </View>

        :
          <View style={{padding:15,flex:1}}>
            <CarregarCliente/>
          </View>
      }
    </Body>
  )
}