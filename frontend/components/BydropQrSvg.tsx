/**
 * frontend/components/BydropQrSvg.tsx
 *
 * Shared deterministic 25x25 SVG QR renderer used for both user QR codes and
 * group invite QR codes (`bydrop://g/<inviteCode>`).
 */

import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Rect } from "react-native-svg";
import * as Icons from "phosphor-react-native";
import { colors } from "../constants/theme";

const MATRIX_SIZE = 25;

export function generateQRMatrix(seed: string): boolean[][] {
    const matrix: boolean[][] = Array(MATRIX_SIZE)
        .fill(false)
        .map(() => Array(MATRIX_SIZE).fill(false));

    const drawFinderPattern = (r0: number, c0: number) => {
        for (let r = 0; r < 7; r++) {
            for (let c = 0; c < 7; c++) {
                const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
                const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
                matrix[r0 + r][c0 + c] = isBorder || isCenter;
            }
        }
    };

    drawFinderPattern(0, 0);
    drawFinderPattern(0, MATRIX_SIZE - 7);
    drawFinderPattern(MATRIX_SIZE - 7, 0);

    for (let i = 8; i < MATRIX_SIZE - 8; i++) {
        matrix[6][i] = i % 2 === 0;
        matrix[i][6] = i % 2 === 0;
    }

    const ar = MATRIX_SIZE - 7;
    const ac = MATRIX_SIZE - 7;
    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
            const isBorder = r === 0 || r === 4 || c === 0 || c === 4;
            const isCenter = r === 2 && c === 2;
            matrix[ar + r][ac + c] = isBorder || isCenter;
        }
    }

    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        hash = (hash << 5) - hash + seed.charCodeAt(i);
        hash |= 0;
    }

    for (let r = 0; r < MATRIX_SIZE; r++) {
        for (let c = 0; c < MATRIX_SIZE; c++) {
            const inTL = r < 8 && c < 8;
            const inTR = r < 8 && c >= MATRIX_SIZE - 8;
            const inBL = r >= MATRIX_SIZE - 8 && c < 8;
            const inTiming = r === 6 || c === 6;
            const inAlignment = r >= ar && r < ar + 5 && c >= ac && c < ac + 5;
            const inCenterBadge = r >= 10 && r <= 14 && c >= 10 && c <= 14;
            if (inTL || inTR || inBL || inTiming || inAlignment || inCenterBadge) continue;
            const pseudo = Math.sin((r * MATRIX_SIZE + c + 1) * hash) * 10000;
            matrix[r][c] = pseudo - Math.floor(pseudo) > 0.48;
        }
    }

    return matrix;
}

interface BydropQrSvgProps {
    value: string;
    size?: number;
    color?: string;
    isGroup?: boolean;
}

export const BydropQrSvg: React.FC<BydropQrSvgProps> = ({
    value,
    size = 210,
    color = colors.neutral900,
    isGroup = false,
}) => {
    const matrix = useMemo(() => generateQRMatrix(value), [value]);
    const moduleSize = size / MATRIX_SIZE;

    return (
        <View style={styles.qrWrapper}>
            <Svg width={size} height={size}>
                {matrix.map((row, r) =>
                    row.map((val, c) => {
                        if (!val) return null;
                        return (
                            <Rect
                                key={`${r}-${c}`}
                                x={c * moduleSize}
                                y={r * moduleSize}
                                width={moduleSize - 0.4}
                                height={moduleSize - 0.4}
                                rx={moduleSize * 0.22}
                                ry={moduleSize * 0.22}
                                fill={color}
                            />
                        );
                    })
                )}
            </Svg>
            <View style={styles.centerLogo}>
                {isGroup ? (
                    <Icons.UsersThree size={22} color={colors.black} weight="fill" />
                ) : (
                    <Icons.ChatCircleDots size={22} color={colors.black} weight="fill" />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    qrWrapper: {
        position: "relative",
        padding: 16,
        backgroundColor: colors.white,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: colors.neutral200,
        alignItems: "center",
        justifyContent: "center",
    },
    centerLogo: {
        position: "absolute",
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 3,
        borderColor: colors.white,
    },
});
