import React, { useState } from 'react'
import { Text, View, StyleSheet, TextInput, Button } from 'react-native'



function App() {

  const [text, setText] = useState("")
  const [uiText, setUIText] = useState("")

  const inputHandler = (e: string) => {
    setText(e)
    // console.log(e)
  }

  const submitText = () => {
    setUIText(text)
    setText("")
  }

  return (
    <>
      <View style={styles.container}>
        <Text style={styles.InputText}>{ uiText }</Text>
        <TextInput
        value={text}
        onChangeText={inputHandler}
        style={styles.mainInput}
        />
        <Button title='Submit' onPress={ submitText }/>
      </View>
    </>
  )
} 

export default App



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center'
  },


  InputText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 30
  },


  mainInput: {
    width: "80%",
    borderWidth: 1,
    borderColor: 'gray',
    marginVertical: 20,
    color: 'white'
  }
})