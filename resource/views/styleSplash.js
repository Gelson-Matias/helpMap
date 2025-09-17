import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from "styled-components/native";


export const Body=styled(LinearGradient).attrs({
    colors: ['#5468FF', '#5468FF'],
    start: { x: 0, y: 0},
    end: { x: 0, y: 0 },
  })`
  flex: 1;
  align-items:center;
  justify-content:center;
 
`;


export const Texto = styled.Text`
    color: #ffffff;
    font-size: 25px;
`;
