import Lucide, { LucideIconName } from '@react-native-vector-icons/lucide';
import { useState } from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { AppText } from './app-text';

export type AppInputProps = TextInputProps & {
    className?: string;
    type?: string;
    label?: string;
    icon?: LucideIconName;
}

export function AppInput({ style, icon, label, className, onFocus, onBlur, ...rest }: AppInputProps) {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View className='gap-2'>
            {label && <AppText className='text-xs font-bold'>{label}</AppText>}
            <View className='relative'>
                <View className='absolute left-4 top-4'>
                    {icon && <Lucide size={16} color={'#8FA2C0'} name={icon} />}
                </View>
                <TextInput
                    onFocus={(event) => {
                        setIsFocused(true);
                        onFocus?.(event);
                    }}
                    onBlur={(event) => {
                        setIsFocused(false);
                        onBlur?.(event);
                    }}
                    style={[styles.defaultInput, icon && styles.hasIcon, isFocused && styles.inputFocused, style]}
                    className={`${className}`} {...rest} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    defaultInput: {
        fontFamily: 'Inter_24pt-Medium',
        borderRadius: 12,
        fontSize: 12,
    }, inputFocused: {
        borderColor: '#2447F5',
        borderWidth: 1,
        shadowColor: '#2447F5',
    }, hasIcon: {
        paddingLeft: 40
    }
});