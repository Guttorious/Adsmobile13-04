import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { useState } from "react";

import Toast from 'react-native-toast-message';

import { supabase } from '@/lib/supabase'

export default function Login() {

    const [nome, setnome] = useState("");
    const [idade, setidade] = useState("");
    const [email, setemail] = useState("");

    const [loading, setLoading] = useState(false)

    async function CadastraAluno() {
        setLoading(true)
        const { data, error } = await supabase
            .from('alunos')
            .insert([
                { nome: nome, idade: idade, email: email },
            ])
            .select()

        if (error) {
            Toast.show({
                type: 'error',
                text1: 'Erro!',
                text2: 'Usuário ou senha inválidos'
            })
            setLoading(false)
        } else {
            Toast.show({
                type: 'success',
                text1: 'Sucesso!',
                text2: 'Login efetuado com sucesso!'
            })
            setLoading(false)
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.aula}>Aula Segunda</Text>
            <Text style={styles.aula}>Temos que Finalizar</Text>
            <Text style={styles.title}>Área Restrita</Text>

            <TextInput
                style={styles.input}
                value={nome}
                onChangeText={setnome}
            />

            <TextInput
                style={styles.input}
                value={idade}
                onChangeText={setidade}
                secureTextEntry
            />
            <TextInput
                style={styles.input}
                value={email}
                onChangeText={setemail}
                secureTextEntry

            />


            <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={CadastraAluno}>
                <Text style={styles.title}>Cadastrar</Text>
            </TouchableOpacity>
            <Toast />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'pink',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontFamily: 'arial',
        fontSize: 24,
        marginBottom: 20,
        color: '#ffffff'
    },
    aula: {
        fontFamily: 'arial',
        fontSize: 34,
        marginBottom: 20,
        color: '#ffffff',
        fontWeight: 'bold',
    },
    input: {
        width: '90%',
        height: 40,
        backgroundColor: '#ffffff',
        padding: 10,
        marginBottom: 24,
    },
    button: {
        width: '90%',
        height: 40,
        backgroundColor: 'green',
        marginBottom: 24,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 20,

    },
    buttonDisabled: {
        backgroundColor: 'gray',
    }
})  