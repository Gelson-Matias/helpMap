import { StyleSheet,Dimensions } from 'react-native';
import { styled } from "styled-components/native";

const { width } = Dimensions.get('window');
const size = width * 0.2; // 20% da largura da tela

export const ButtonTouchableHighlight=styled.TouchableHighlight`
    position: absolute;
    bottom: 30px;
    right: 20px;
    width: ${size}px; 
    height: ${size}px;
    border-radius: ${size / 2}px;
    justify-content: center;
    align-items: center;
    background-color: #5468FF;

`;