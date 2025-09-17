import { StyleSheet,Dimensions } from 'react-native';
import { styled } from "styled-components/native";

const { width } = Dimensions.get('window');
const size = width * 0.5; // 20% da largura da tela
const size01 = width * 0.3; // 20% da largura da tela

console.log(width);
console.log(size);
export const ButtonTouchableHighlight=styled.TouchableHighlight`
    width: ${size}px; 
    height: ${size}px;
    border-radius: ${size / 2}px;
    justify-content: center;
    align-items: center;
    background-color: #28a745;

`;
export const ButtonToucha=styled.TouchableHighlight`
    width: ${size01}px; 
    height: ${size01}px;
    border-radius: ${size / 2}px;
    justify-content: center;
    align-items: center;
    background-color: #75be7f;
  
    
`;


