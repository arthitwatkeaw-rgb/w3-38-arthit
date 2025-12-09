import { View,Text,Button ,StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    const router = useRouter()
    
    return(
        <View style={styles.box}>
            <Text  style={styles.textTitle}>HOME</Text>
            <Button title="ไปหน้า 2" onPress={() => router.navigate('/rectangle')}/>
        </View>
    )
}

const styles =StyleSheet.create({
    box:{
        flex: 2,
        backgroundColor: "black",
        justifyContent:"center",
        alignItems:"center"
    },
    textTitle:{
        fontSize:62,
        fontFamily:"800",
        color:"white"
    }
})