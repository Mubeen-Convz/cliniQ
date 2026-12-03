import Lucide, { LucideIconName } from "@react-native-vector-icons/lucide";
import { AppText } from "@/components/UI/app-text";
import {
    Pressable,
    PressableProps,
    PressableStateCallbackType,
    StyleSheet,
} from "react-native";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "white";
type ButtonSize = "small" | "medium" | "large";
type IconPosition = "left" | "right";

export type AppButtonProps = Omit<PressableProps, "children" | "style"> & {
    className?: string;
    size?: ButtonSize;
    style?: PressableProps["style"];
    textClassName?: string;
    title: string;
    variant?: ButtonVariant;
    icon?: LucideIconName;
    iconPosition?: IconPosition;
};

const variantClasses: Record<ButtonVariant, { button: string; text: string; iconColor: string }> = {
    primary: { button: "bg-primary", text: "text-white", iconColor: "#FFFFFF" },
    secondary: { button: "bg-bg border border-border", text: "text-slate-900", iconColor: "#0F172A" },
    outline: { button: "border border-border", text: "text-slate-900", iconColor: "#0F172A" },
    ghost: { button: "bg-transparent", text: "text-primary", iconColor: "#2447F5" },
    white: { button: "bg-white", text: "text-black", iconColor: "#000000" }
};

const sizeClasses: Record<ButtonSize, string> = {
    small: "px-3 py-2",
    medium: "px-4 py-3",
    large: "px-5 py-4",
};

export function AppButton({
    className,
    disabled,
    onPress,
    size = "medium",
    style,
    textClassName,
    title,
    variant = "primary",
    icon,
    iconPosition = "left",
    ...rest
}: AppButtonProps) {
    const handleStyle = (state: PressableStateCallbackType) => [
        typeof style === "function" ? style(state) : style,
        state.pressed && styles.pressed,
        disabled && styles.disabled,
    ];

    return (
        <Pressable
            accessibilityRole="button"
            className={`flex-row items-center justify-center gap-2 rounded-xl ${variantClasses[variant].button} ${sizeClasses[size]} ${className ?? ""}`}
            disabled={disabled}
            onPress={onPress}
            style={handleStyle}
            {...rest}
        >
            {icon && iconPosition === "left" && (
                <Lucide name={icon} size={16} color={variantClasses[variant].iconColor} />
            )}
            <AppText
                className={`text-xs font-bold ${variantClasses[variant].text} ${textClassName ?? ""}`}
            >
                {title}
            </AppText>
            {icon && iconPosition === "right" && (
                <Lucide name={icon} size={16} color={variantClasses[variant].iconColor} />
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    pressed: {
        opacity: 0.8,
    },
    disabled: {
        opacity: 0.5,
    },
});
