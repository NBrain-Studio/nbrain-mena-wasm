#![no_std]

/// Exact half-up integer minor-unit VAT calculation (rate_bps: 1500 = 15%, 1400 = 14%, 1000 = 10%, 500 = 5%).
#[no_mangle]
pub extern "C" fn calc_vat_minor(net_minor: i64, rate_bps: i64) -> i64 {
    (net_minor * rate_bps + 5000) / 10000
}

/// Exact integer minor-unit gross invoice total (net + VAT).
#[no_mangle]
pub extern "C" fn calc_gross_minor(net_minor: i64, rate_bps: i64) -> i64 {
    net_minor + calc_vat_minor(net_minor, rate_bps)
}

/// Returns 1 if an ELF64 PT_LOAD segment satisfies Google Play's 16KB page-size rule, else 0.
#[no_mangle]
pub extern "C" fn elf64_ptload_16kb_ok(p_align: u64, p_vaddr: u64, p_offset: u64) -> i32 {
    if p_align >= 16384 && (p_vaddr & 16383) == (p_offset & 16383) { 1 } else { 0 }
}

/// Returns single-byte ZATCA TLV wire length (value_len + 2) or -1 if > 255.
#[no_mangle]
pub extern "C" fn tlv_wire_len(value_byte_len: u32) -> i32 {
    if value_byte_len <= 255 { (value_byte_len + 2) as i32 } else { -1 }
}
