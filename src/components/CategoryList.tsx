
import React from 'react';
import {
    ScrollView,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import colors from '../constants/colors';

const categories = [
    { name: 'Todos', emoji: '🏘️' },
    { name: 'Comida', emoji: '🍔' },
    { name: 'Moda', emoji: '👗' },
    { name: 'Belleza', emoji: '💇' },
    { name: 'Servicios', emoji: '🔧' },
    { name: 'Artesanías', emoji: '🎨' },
];

interface Props {
    selected: string;
    onSelect: (category: string) => void;
}

export default function CategoryList({ selected, onSelect }: Props) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {categories.map((category) => {
                const active = selected === category.name;

                return (
                    <TouchableOpacity
                        key={category.name}
                        style={[styles.item, active && styles.active]}
                        onPress={() => onSelect(category.name)}
                    >
                        <Text style={[styles.text, active && styles.activeText]}>
                            {category.emoji} {category.name}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 18,
        paddingBottom: 25,
        gap: 10,
    },
    item: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        paddingVertical: 13,
        paddingHorizontal: 15,
    },
    active: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    text: {
        color: colors.text,
        fontWeight: '600',
        fontSize: 13,
    },
    activeText: {
        color: colors.white,
    },
});
