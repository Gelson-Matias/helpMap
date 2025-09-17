import { StyleSheet,Dimensions } from 'react-native';
import { styled } from "styled-components/native";

const { width } = Dimensions.get('window');
const size = width * 0.4; // 20% da largura da tela

export const Body=styled.View`
    flex:1;    
    background: white;
`;

export const ViewForm=styled.View`
    padding:10px;
    padding-top:12px;
    padding-bottom:15px;
    background-color: #F6F6F6;
`;
export const Label=styled.Text`
   color:black;
`;

export const DivInput=styled.View`
   padding-right:5px;
   flex: 5;
`;
export const DivButtomSearch=styled.View`
   flex: 1;
   padding: 0px;
   margin: 0px;
`;
export const ButtonSearch=styled.TouchableHighlight`
   background-color: #4aa9ff;
   align-items: center;
   border-radius: 5px;
   width:100%;
   height: 40px;
   padding:5px
`;
export const Header=styled.View`
  flex-direction: row;
  /* align-items: center; */
`;


export const Lista=styled.View`
    flex:1;
    flex-direction:row;
    align-items:center;
    padding-bottom:3px;
    border-bottom-color:#D5B95C;
    border-bottom-width: 1px;
    border-bottom-right-radius: 5px;
    border-bottom-left-radius: 5px;
`;
export const Menu=styled.View`
    flex-direction: row;
    justify-content: space-around;
    padding-top: 7px;
    padding-bottom: 7px;
    background-color: #1A91FF;
    border-radius: 100px;
`;
export const Open=styled.TouchableHighlight`
    padding: 8px;
    border-radius: 100px;
`;

export const Close=styled.TouchableHighlight`
    padding: 8px;
    border-radius: 100px;
`;
export const TextNavButton=styled.Text`
    /* color: #ADDBFF; */
    font-size: 19px;
`;





export const ViewLista=styled.View`
   /* background-color: red; */
   padding: 10px;
`;
export const ViewListaDados=styled.View`
    background-color: #cae4fe;
    padding: 10px;
    /* width: 160px; */
    border-radius: 7px;
`;

export const ViewFoto=styled.View`
    flex: 1;
    
    padding: 10px;
    width: ${size}px; 
    height: ${size}px;
    border-radius: ${size / 2}px;
    justify-content: center;
    align-items: center;
    background-color: #28a745;
   `;
export const ViewNome=styled.View`
    flex:1;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    align-self: center;
    padding-top: 15px;
`;
export const ViewEmpresa=styled.View`
   padding: 5px;
`;
export const ViewEstado=styled.View`
    background-color: #00c0ff;
    align-items: center;
    justify-content: center;
    padding: 5px;
    border-radius: 100px;
`;








