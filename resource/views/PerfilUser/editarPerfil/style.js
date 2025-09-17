import { StyleSheet } from 'react-native';
import { styled } from "styled-components/native";

export const Body=styled.View`
    flex:1;    
    background-color: #f3feff;
`;

export const Header=styled.View`
    padding:10px
`;
export const DivHeader=styled.View`
   justify-content:center;
   flex-direction: row;
   align-items: flex-end;
   padding: 5%;
   padding-top: 10%;
   padding-left:0px;
   padding-right:0px;
   
`;

export const ViewFormLoginf=styled.View`
    flex:1;
    padding-top:10%;
    padding-left:0px;
    padding-right:0px;
`;
export const InputText=styled.TextInput`
    background:#FFFFFF;
    border-radius: 4px;
    width:100%;
    height: 38px;
    padding:5px;
    border:#ced4da 1px solid;
    padding-left:0px;
    padding-right:0px;
`;
export const Label=styled.Text`
   color:#8f8c8c;
`;

export const DivInput=styled.View`
   padding:5px;
   padding-top:4px;
   padding-bottom:5px;
`;
export const Aside=styled.View`
   padding:5px;
   flex:0.9;
   flex-direction: row;
   justify-content: center;
   padding-left:0px;
   padding-right:0px;
`;

export const DivButton=styled.View`
   padding:5px;
   padding-left:0px;
   padding-right:0px;
`;
export const ButtonCadatro=styled.TouchableHighlight`
   background-color: #1A91FF;
   align-items: center;
   border-radius: 5px;
   padding: 3%;
   padding-left:0px;
   padding-right:0px;
`;



