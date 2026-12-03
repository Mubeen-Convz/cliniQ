import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "./app-text";

export type BadgeProps = {
    name: string;
    gradient: 'orange' | 'blue' | 'green' | 'red';
    classNames?: string;
    size?: 'lg' | 'sm'
}

export function ProfileBadge({ name, gradient, classNames, size = 'lg' }: BadgeProps) {

    const initial = useMemo(() => {
        const names = name.split(' ')
        return names.map(n => n.charAt(0).toUpperCase()).splice(0, 2).join('');
    }, [name]);

    return (
        <View style={styles[gradient]} className={`rounded-full items-center justify-center ${size === 'lg' ? 'w-12 h-12' : 'w-10 h-10'}  ${classNames}`}>
            <AppText style={stylesFont[gradient]} className={`font-bold ${size === 'lg' ? 'text-lg ' : 'text-sm'}`}>{initial}</AppText>
        </View>
    )
}

const styles = StyleSheet.create({
    orange: {
        experimental_backgroundImage: `linear-gradient(135deg, #FFD7C2, #F5A98B)`,
    }, blue: {
        experimental_backgroundImage: `linear-gradient(135deg, #c2cbff, #8c8bf5)`,
    }, green: {
        experimental_backgroundImage: `linear-gradient(135deg, #c2ffd4, #8bf5a7)`,
    }, red: {
        experimental_backgroundImage: `linear-gradient(135deg, #ffc2d4, #f58ba4)`,
    }
});

const stylesFont = StyleSheet.create({
    orange: {
        color: '#7A3418'
    }, blue: {
        color: '#28187a'
    }, green: {
        color: '#187a25'
    }, red: {
        color: '#7a1829'
    }
});