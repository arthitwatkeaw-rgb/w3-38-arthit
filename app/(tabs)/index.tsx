import { View,Text,Button ,StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    const router = useRouter()
    
    return(
        <View style={styles.box}>
            <Text  style={styles.textTitle}>HOME</Text>
            <View style={{gap:15}}>
            <Button title="คำนวนพื้นที่สี่เหลี่ยม" onPress={() => router.navigate('/rectangle')}/>
            <Button title="คำนวนพื้นที่นิ้วเป็นเซนติเมตร" onPress={() => router.navigate('/inches')}/>
            </View>
            
        </View>
        
       
    )
}

const styles =StyleSheet.create({
    box:{
        flex: 2,
        backgroundColor: "orange",
        justifyContent:"center",
        alignItems:"center"
    },
    textTitle:{
        fontSize:62,
        fontFamily:"800",
        color:"white"
    }
})