/**
 * frontend/components/SkeletonLoader.tsx
 *
 * Lightweight Reanimated shimmer/pulse skeleton loaders supporting both light and dark themes.
 * Uses only built-in react-native-reanimated (zero extra native dependencies).
 */

import React, { useEffect } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
import { colors, radius, spacingX, spacingY } from "../constants/theme";
import { scale, verticalScale } from "../utils/styling";

interface SkeletonBoxProps {
    width?: number | `${number}%`;
    height: number;
    borderRadius?: number;
    dark?: boolean;
    style?: StyleProp<ViewStyle>;
}

export const SkeletonBox: React.FC<SkeletonBoxProps> = ({
    width = "100%",
    height,
    borderRadius = radius._10,
    dark = false,
    style,
}) => {
    const pulse = useSharedValue(0.45);

    useEffect(() => {
        pulse.value = withRepeat(
            withTiming(0.95, { duration: 850, easing: Easing.inOut(Easing.ease) }),
            -1,
            true
        );
    }, [pulse]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: pulse.value,
    }));

    return (
        <Animated.View
            style={[
                {
                    width,
                    height,
                    borderRadius,
                    backgroundColor: dark ? "rgba(255,255,255,0.12)" : colors.neutral200,
                },
                animatedStyle,
                style,
            ]}
        />
    );
};

export const ConversationListSkeleton: React.FC<{ count?: number; dark?: boolean }> = ({
    count = 6,
    dark = false,
}) => (
    <View style={styles.listWrap}>
        {Array.from({ length: count }).map((_, i) => (
            <View key={i} style={styles.convRow}>
                <SkeletonBox width={scale(50)} height={scale(50)} borderRadius={radius.full} dark={dark} />
                <View style={styles.rowTextCol}>
                    <View style={styles.rowTopLine}>
                        <SkeletonBox width="52%" height={verticalScale(14)} dark={dark} />
                        <SkeletonBox width={scale(42)} height={verticalScale(10)} dark={dark} />
                    </View>
                    <SkeletonBox width="78%" height={verticalScale(11)} dark={dark} />
                </View>
            </View>
        ))}
    </View>
);

export const SharedMediaSkeleton: React.FC<{ tab?: "media" | "docs" | "links" }> = ({
    tab = "media",
}) => {
    if (tab === "media") {
        return (
            <View style={styles.gridWrap}>
                {Array.from({ length: 9 }).map((_, i) => (
                    <SkeletonBox
                        key={i}
                        width="31.5%"
                        height={scale(108)}
                        borderRadius={radius._12}
                    />
                ))}
            </View>
        );
    }
    return (
        <View style={styles.listWrap}>
            {Array.from({ length: 6 }).map((_, i) => (
                <View key={i} style={styles.docSkeletonCard}>
                    <SkeletonBox width={scale(40)} height={scale(40)} borderRadius={radius._10} />
                    <View style={styles.rowTextCol}>
                        <SkeletonBox width="64%" height={verticalScale(13)} />
                        <SkeletonBox width="40%" height={verticalScale(10)} />
                    </View>
                </View>
            ))}
        </View>
    );
};

export const CallLogsSkeleton: React.FC<{ count?: number }> = ({ count = 7 }) => (
    <View style={styles.listWrap}>
        {Array.from({ length: count }).map((_, i) => (
            <View key={i} style={styles.convRow}>
                <SkeletonBox width={verticalScale(44)} height={verticalScale(44)} borderRadius={radius.full} />
                <View style={styles.rowTextCol}>
                    <SkeletonBox width="48%" height={verticalScale(14)} />
                    <SkeletonBox width="62%" height={verticalScale(11)} />
                </View>
                <SkeletonBox width={verticalScale(36)} height={verticalScale(36)} borderRadius={radius.full} />
            </View>
        ))}
    </View>
);

export const ChatMessagesSkeleton: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
    <View style={styles.chatWrap}>
        <View style={[styles.bubbleRow, { justifyContent: "flex-start" }]}>
            <SkeletonBox width="66%" height={verticalScale(44)} borderRadius={radius._15} dark={dark} />
        </View>
        <View style={[styles.bubbleRow, { justifyContent: "flex-end" }]}>
            <SkeletonBox width="58%" height={verticalScale(36)} borderRadius={radius._15} dark={dark} />
        </View>
        <View style={[styles.bubbleRow, { justifyContent: "flex-start" }]}>
            <SkeletonBox width="74%" height={verticalScale(56)} borderRadius={radius._15} dark={dark} />
        </View>
        <View style={[styles.bubbleRow, { justifyContent: "flex-end" }]}>
            <SkeletonBox width="46%" height={verticalScale(38)} borderRadius={radius._15} dark={dark} />
        </View>
    </View>
);

export const ProfileCardSkeleton: React.FC = () => (
    <View style={{ gap: verticalScale(8), marginTop: verticalScale(6) }}>
        <SkeletonBox width="86%" height={verticalScale(12)} />
        <SkeletonBox width="58%" height={verticalScale(12)} />
    </View>
);

const styles = StyleSheet.create({
    listWrap: {
        paddingHorizontal: spacingX._20,
        paddingTop: spacingY._10,
        gap: verticalScale(12),
        width: "100%",
    },
    convRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: scale(12),
        paddingVertical: verticalScale(4),
    },
    rowTextCol: {
        flex: 1,
        gap: verticalScale(7),
    },
    rowTopLine: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    gridWrap: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: scale(8),
        paddingHorizontal: spacingX._15,
        paddingTop: spacingY._12,
    },
    docSkeletonCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: scale(12),
        backgroundColor: colors.neutral50,
        borderRadius: radius._12,
        padding: spacingX._12,
    },
    chatWrap: {
        width: "100%",
        paddingHorizontal: spacingX._15,
        paddingVertical: spacingY._15,
        gap: verticalScale(12),
    },
    bubbleRow: {
        flexDirection: "row",
        width: "100%",
    },
});
