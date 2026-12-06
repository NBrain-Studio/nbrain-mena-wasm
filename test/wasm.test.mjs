import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadNBrainWasm } from "../dist/index.mjs";

test("validates and executes standalone nbrain_kernel.wasm binary", async () => {
  const fileBytes = new Uint8Array(readFileSync(new URL("../dist/nbrain_kernel.wasm", import.meta.url)));
  assert.equal(WebAssembly.validate(fileBytes), true);
  const wasm = await loadNBrainWasm(fileBytes);
  // Saudi 15% VAT on 1000.00 SAR (100000 halalas)
  assert.equal(wasm.calcVatMinor(100000n, 1500n), 15000n);
  assert.equal(wasm.calcGrossMinor(100000n, 1500n), 115000n);
  // Bahrain 10% VAT
  assert.equal(wasm.calcVatMinor(100000n, 1000n), 10000n);
  // Egypt 14% VAT
  assert.equal(wasm.calcVatMinor(100000n, 1400n), 14000n);
  // Android 16KB ELF64 alignment
  assert.equal(wasm.elf64PtLoad16kbOk(16384n, 0x4000n, 0x4000n), true);
  assert.equal(wasm.elf64PtLoad16kbOk(4096n, 0x1000n, 0x1000n), false);
  // TLV wire length
  assert.equal(wasm.tlvWireLen(42), 44);
  assert.equal(wasm.tlvWireLen(300), -1);
});
