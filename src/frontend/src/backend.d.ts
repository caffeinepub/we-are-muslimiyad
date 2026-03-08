import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface backendInterface {
    getCounter(dhikrType: string): Promise<bigint>;
    getHighScore(): Promise<bigint>;
    getMadhab(): Promise<string>;
    incrementCounter(dhikrType: string): Promise<void>;
    initializeTasbihCounters(): Promise<void>;
    resetCounter(dhikrType: string): Promise<void>;
    saveQuizScore(score: bigint): Promise<void>;
    setMadhab(newMadhab: string): Promise<void>;
}
