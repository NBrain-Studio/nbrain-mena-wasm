export declare const WASM_BASE64: string;
export declare function decodeWasmBytes(): Uint8Array;
export interface NBrainWasmKernel {
  bytesLength: number;
  calcVatMinor(netMinor: bigint | number, rateBps: bigint | number): bigint;
  calcGrossMinor(netMinor: bigint | number, rateBps: bigint | number): bigint;
  elf64PtLoad16kbOk(pAlign: bigint | number, pVaddr: bigint | number, pOffset: bigint | number): boolean;
  tlvWireLen(valByteLen: number): number;
}
export declare function loadNBrainWasm(customBytes?: Uint8Array | null): Promise<NBrainWasmKernel>;
