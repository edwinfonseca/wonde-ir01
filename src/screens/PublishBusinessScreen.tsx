
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import colors from '../constants/colors';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'PublishBusiness'
>;

export default function PublishBusinessScreen({
    navigation,
}: Props) {
    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={colors.background}
                barStyle="dark-content"
            />

            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backText}>‹ Volver</Text>
                </TouchableOpacity>

                <Text style={styles.title}>Publicar negocio</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.emoji}>🏪</Text>

                <Text style={styles.heading}>
                    Dale visibilidad a tu emprendimiento
                </Text>

                <Text style={styles.description}>
                    Registra tu negocio en La Cuadra y permite
                    que más personas descubran tus productos
                    y servicios.
                </Text>

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>
                        Próximamente: formulario
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        marginTop: StatusBar.currentHeight,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
    },
    backButton: {
        backgroundColor: colors.white,
        paddingHorizontal: 13,
        paddingVertical: 9,
        borderRadius: 10,
    },
    backText: {
        color: colors.primary,
        fontWeight: 'bold',
    },
    title: {
        color: colors.text,
        fontSize: 19,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 25,
    },
    emoji: {
        fontSize: 75,
        marginBottom: 20,
    },
    heading: {
        fontSize: 23,
        fontWeight: 'bold',
        color: colors.text,
        textAlign: 'center',
    },
    description: {
        fontSize: 15,
        color: colors.muted,
        textAlign: 'center',
        lineHeight: 23,
        marginTop: 12,
    },
    button: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 12,
        marginTop: 25,
    },
    buttonText: {
        color: colors.white,
        fontWeight: 'bold',
    },
});
