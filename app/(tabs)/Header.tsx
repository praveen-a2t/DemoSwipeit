import { View, Text } from 'react-native'
import React from 'react'

const Header = () => {
  return (
    <View style={{marginLeft:15,marginTop:100}}>
      <Text style={{fontWeight:'bold', fontSize:30}}>
        SignIn with Google Using React Native Expo and Firebase
      </Text>
    </View>
  )
}

export default Header