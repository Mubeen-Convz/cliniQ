import { Switch, SwitchProps } from "react-native";

export type AppSlideToggleProps = Omit<SwitchProps, "value" | "onValueChange"> & {
    className?: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
};

export function AppSlideToggle({
    className,
    trackColor,
    thumbColor = "#FFFFFF",
    ...rest
}: AppSlideToggleProps) {
    return (
        <Switch
            accessibilityRole="switch"
            className={className}
            trackColor={{
                false: "#D8E2EC",
                true: "#2447F5",
                ...trackColor,
            }}
            thumbColor={thumbColor}
            {...rest}
        />
    );
}
