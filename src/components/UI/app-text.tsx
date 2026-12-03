import { StyleSheet, Text, TextProps } from "react-native";

export type AppTextProps = TextProps & {
    className?: string;
    type?: 'status'
}

export function AppText({ style, className, type, ...rest }: AppTextProps) {
    if (type === 'status') {
        return (
            <Text style={[styles.status, style]} className={`${className}`} {...rest} />
        )
    }
    return (
        <Text style={[styles.defaultFont, style]} className={`${className}`} {...rest} />
    )
}

const styles = StyleSheet.create({
    defaultFont: {
        fontFamily: 'Inter_24pt-Medium',
    },
    status: {
        fontFamily: 'Inter_24pt-Medium',
        fontSize: 9,
        borderRadius: 20,
        paddingTop: 5,
        paddingBottom: 5,
        paddingRight: 10,
        paddingLeft: 10,
        width: 'fit-content'
    }
});