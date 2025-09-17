import { createDrawerNavigator } from "@react-navigation/drawer";
import PerfilUser from "../../resource/views/PerfilUser";
import { SimpleLineIcons,FontAwesome,MaterialCommunityIcons,FontAwesome5,AntDesign } from '@expo/vector-icons'; 
import CadastroFuncionario from "../../resource/views/CadastroUser";
import HelpMap from "../../resource/views/helpMap";
import {DrawerNavigator} from './style'
import DrawNav from ".";

const Drawer=createDrawerNavigator()
export default function DrawerRoute() {
  

  return (
    <Drawer.Navigator drawerContent={props=><DrawNav{...props}/>} screenOptions={{
      headerBackground: () => <DrawerNavigator />,
    //   headerStyle:{
    //   backgroundColor:()=><DrawerNavigator/> ,
      
    // },
    
    drawerContentStyle:{
      backgroundColor: '#dbeafa'
    },
   
    drawerLabelStyle:{
      fontSize:18,
      marginLeft:-24,
    },
    drawerActiveBackgroundColor:'#5468FF',
    drawerActiveTintColor:'#fff',
    drawerInactiveTintColor:'#333'
    }} initialRouteName="HelpMap">
      <Drawer.Screen
            name="HelpMap"
            component={HelpMap}
            options={{
              headerTitleStyle:{
                color:'white',
                fontSize:20,
                alignItems:'center',
                justifyContent:'center',
                // display:'none'
              },
              title:'Incío',
              drawerIcon:({color,size})=><AntDesign name="home" size={24} color={color} />,
            }}
        />
        <Drawer.Screen
            name="PerfilUser"
            component={PerfilUser}
            options={{
              headerTitleStyle:{
                color:'white',
                fontSize:20,
                alignItems:'center',
                justifyContent:'center'
              },
              title:'Meu perfil',
              drawerIcon:({color,size})=><FontAwesome5 name="user" size={26} color={color} />,
            }}
        />
        <Drawer.Screen
            name="CadastroFuncinario"
            component={CadastroFuncionario}
            options={{
              headerTitleStyle:{
                color:'white',
                fontSize:20,
                alignItems:'center',
                justifyContent:'center',
                // display:'none'
              },
              title:'Criar cadastro',
             
              drawerIcon:({color,size})=><FontAwesome5 name="user-plus" size={24} color={color} />,
            }}
        />
        
    </Drawer.Navigator>
  )
}