import React from 'react';
import {View,Text,Button,Animated,NativeModules,TextInput} from 'react-native';
const model = require('./model');
export default function App(){
  const [level,setLevel]=React.useState('Ready');
  return <View style={{padding:60}}><Text>{level}</Text>
    <Button title="Refresh" onPress={()=>model(NativeModules.BatteryInfo).then(setLevel,()=>setLevel('Read failed'))}/></View>;
}
