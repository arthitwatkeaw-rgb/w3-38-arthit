import { View,Text,Button ,StyleSheet ,TextInput } from "react-native";
import { useState } from "react";
export default function Rectangle(){
    //พท.สี่เหลี่ยม = กว้าง * ยาว
    //  60  = 6*10
    // Output =Input* Input
const [area, setArea] = useState (0)
const [width,setwidth] = useState (0)
const [length,setlength] = useState(0)

function rectanglaCal(){
    var result = width * length
    setArea(result)
}

    return(
        <View style={styles.box}>
            <Text  style={styles.textTitle}>คำนวนพื้นที่สี่เหลี่ยม</Text>
            {/*<Button title="ไปหน้า 2"/>*/}

            <Text>ความกว้าง คือ {width} ชม.</Text>
            <Text>ความยาว คือ {length} ชม.</Text>
            <Text>พื้นที่สี่เหลีี่อม คือ {area} ดร.ชม.</Text>
            
            <TextInput style={styles.textInput} placeholder="กรอกความกว้าง" 
            placeholderTextColor="gray"
            value={width.toString()}
            onChangeText={(w) => setwidth(Number(w))}
            />
            

            <TextInput  style={styles.textInput}  placeholder="กรอกความยาว" 
            placeholderTextColor="gray"
            value={length.toString()}
            onChangeText={(l) => setlength(Number(l))}
            />
            

           <Button  title ="คำนวน" onPress={() => rectanglaCal()}  />
        </View>
    )
}

const styles =StyleSheet.create({   
    box:{
        flex:4,
        backgroundColor: "orange",
        justifyContent:"center",
        alignItems:"center",
        gap:22
    },
    textTitle:{
        fontSize:44,
        fontFamily:"700",
        color:"white"
    },

    textInput:{
        fontSize:22,
        borderWidth:3,
        borderColor:"yellow",
        width:"80%",
        borderRadius: 22,
    }
})