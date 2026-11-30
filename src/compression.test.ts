import { describe, it, expect } from "vitest";
import { compress as compressRLE, decompress as decompressRLE } from "./RLE/compression";
import { compress as compressHuffman, decompress as decompressHuffman } from "./Huffman/compression";
import { compress as compressPattern, decompress as decompressPattern } from "./pattern/compression";

describe("RLE", () => {
  it("compresses and decompresses repeated characters", () => {
    const compressed = compressRLE("aaabbc");
    expect(compressed).toBe("a 3 b 2 c 1");
    expect(decompressRLE(compressed)).toBe("aaabbc");
  });
});

describe("Huffman", () => {
  it("compresses and decompresses text losslessly", () => {
    const input = "abracadabra";
    const { compressed, map } = compressHuffman(input);
    expect(compressed).toMatch(/^[01]+$/);
    expect(decompressHuffman(compressed, map)).toBe(input);
  });
});

describe("Pattern", () => {
  it("compresses and decompresses repeated words", () => {
    const input = "hello world hello world";
    const { compressed, map } = compressPattern(input);
    expect(compressed.length).toBeLessThan(input.length);
    expect(decompressPattern(compressed, map)).toBe(input);
  });
});
