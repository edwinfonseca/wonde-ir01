
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import colors from '../constants/colors';

interface Props {
    value: string;
    onChange: (text: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Buscar negocios o productos..."
                placeholderTextColor={colors.muted}
                value={value}
                onChangeText={onChange}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 18,
        marginBottom: 25,
        backgroundColor: colors.white,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: colors.border,
    },
    input: {
        padding: 16,
        fontSize: 14,
        color: colors.text,
    },
});
