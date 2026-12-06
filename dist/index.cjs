/**
 * @nbrain/mena-wasm (v1.0.0)
 * W3C WebAssembly 1.0 binary kernel & universal ESM loader for Node, Deno, Bun, Workers, and Browsers.
 * Built by Eng. Nadeem Mohamed Badr El-Din (https://nadeembadr.com/about/) & NBrain (https://nbra.in/).
 */
const WASM_BASE64 = "AGFzbQEAAAABEwNgAn5+AX5gA35+fgF/YAF/AX8DBQQAAAECB0sEDmNhbGNfdmF0X21pbm9yAAAQY2FsY19ncm9zc19taW5vcgABFGVsZjY0X3B0bG9hZF8xNmtiX29rAAIMdGx2X3dpcmVfbGVuAAMKSQQQACAAIAF+QognfEKQzgB/CwsAIAAgACABEAB8CxkAIABCgIABWiABQv//AIMgAkL//wCDUXELEAAgAEECakF/IABB/wFNGws=";

function decodeWasmBytes() {
  if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(WASM_BASE64, "base64"));
  const bin = atob(WASM_BASE64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function loadNBrainWasm(customBytes = null) {
  const bytes = customBytes || decodeWasmBytes();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const ex = instance.exports;
  return {
    bytesLength: bytes.length,
    calcVatMinor: (netMinor, rateBps) => ex.calc_vat_minor(BigInt(netMinor), BigInt(rateBps)),
    calcGrossMinor: (netMinor, rateBps) => ex.calc_gross_minor(BigInt(netMinor), BigInt(rateBps)),
    elf64PtLoad16kbOk: (pAlign, pVaddr, pOffset) => ex.elf64_ptload_16kb_ok(BigInt(pAlign), BigInt(pVaddr), BigInt(pOffset)) === 1,
    tlvWireLen: (valByteLen) => ex.tlv_wire_len(Number(valByteLen)),
  };
}

module.exports = { WASM_BASE64, decodeWasmBytes, loadNBrainWasm };
