import { StyleSheet } from 'react-native';
import { styled } from "styled-components/native";

export const Body=styled.View`
    flex:1;
    /* background-color: #E5F1FB; */
`;
export const Setion=styled.View`
    
    padding-left: 12px;
    padding-right: 12px;
    padding-top: 15px;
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
    font-size: 19px;
`;


