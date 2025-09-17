import { StyleSheet, Dimensions} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from "styled-components/native";

const { width } = Dimensions.get('window');
const size = width * 0.2; // 20% da largura da tela

export const DrawerNavigator=styled(LinearGradient).attrs({
    colors: ['#5468FF', '#5468FF'],
    start: { x: 0, y: 5 },
    end: { x: 0.9, y: 4 },
  })`
  flex: 1;
`;

export const FotoUser=styled.View`
    width: ${size}px; 
    height: ${size}px;
    border-radius: ${size / 2}px;
    justify-content: center;
    align-items: center;
    background-color: #ffffff;

`;



