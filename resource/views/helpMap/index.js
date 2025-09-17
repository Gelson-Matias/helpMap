import { View, Text, TouchableHighlight, ScrollView } from 'react-native'
import React, { useState } from 'react'
import Map from './map'
import Help from './help'
import { Body,Menu,Open,Close,TextNavButton,Setion} from './style'
import {Feather,FontAwesome,MaterialIcons,FontAwesome5} from "@expo/vector-icons";


export default function HelpMap() {
    let [screen,setScreen]=useState(true)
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
  return (
    <Body>
        <View style={{padding:10}}>
            <Menu>
                <View>
                    <Open style={{backgroundColor: showScreem,}} onPress={()=>openScreen('open')}>
                        <TextNavButton style={{color:colorTexto}}><FontAwesome5 name="info" size={24} color="#1A91FF" /> Pedir Ajuda</TextNavButton>
                        </Open>
                </View>
                <View>
                    <Close style={{backgroundColor: hideScreem}} onPress={()=>openScreen('close')}><TextNavButton style={{color:defaultColorTexto}}><FontAwesome name="map" size={24} color="#1A91FF" /> Meu mapa</TextNavButton></Close>
                </View>
            </Menu>
        </View>
       
                {screen?
                    <ScrollView style={{ flex:1}}> 
                        <Setion>
                            <Help/>
                        </Setion>
                     </ScrollView> 
                    
                    :  
                  
                    <Map style={{flex:1}}/>

                }
        
        
    </Body>
  )
}