import { View,Text,Button ,StyleSheet ,TextInput } from "react-native";
import { useState } from "react";
export default function Rectangle(){
    //พท.สี่เหลี่ยม = กว้าง * ยาว
    //  60  = 6*10
    // Output =Input* Input

const [Inches, setInches] = useState (0)
const [Centimeters,setCentimeters] = useState (0)

function inchesCal(){
    var result = Centimeters * 2.54
    setInches(result)
}

    return(
        <View style={styles.box}>
            <Text  style={styles.textTitle}>คำนวนพื้นที่นิ้วเป็นเซนติเมตร</Text>
            {/*<Button title="ไปหน้า 2"/>*/}

            <Text> {Centimeters} นิ้ว.</Text>
            <Text>  {Inches} เซนติเมตร.</Text>
            
            
            <TextInput style={styles.textInput} placeholder="กรอกความกว้าง" 
            placeholderTextColor="gray"
            value={Centimeters.toString()}
            onChangeText={(w) => setCentimeters(Number(w))}
            />

           <Button  title ="คำนวน" onPress={() =>inchesCal()}  />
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
        fontSize:34,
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