/** Land/ocean mask for the hero globe (components/modules/Hero/HeroGlobe.tsx).
 *
 *  WHY a baked bitmask instead of geometry: the globe places its dots with a
 *  golden-angle (Fibonacci) spiral, which is a pure function of the point index
 *  — so whether index i falls on land is ALSO a pure function of i. Deciding
 *  that once, offline, turns a per-mount point-in-polygon sweep over every
 *  continent (~1.6M operations) into a single bit lookup, and ships the whole
 *  world in 1.2KB with no dependency, no fetch, and no possibility of the
 *  server and client disagreeing.
 *
 *  Bit i of the decoded byte string (MSB first) is 1 when sphere point i lands
 *  on a continent. Generated from coarse continental outlines at roughly
 *  1-degree fidelity — enough to read unmistakably as Earth at hero scale,
 *  deliberately not a survey-grade coastline.
 *
 *  Regenerating: the point count and the mask are a matched pair. Changing
 *  GLOBE_POINT_COUNT without regenerating the mask silently misaligns every
 *  continent, so change both together or neither. */

/** Number of points in the sphere spiral. MUST match the mask's bit length. */
export const GLOBE_POINT_COUNT = 14000;

/** base64 of 14000 packed bits, MSB first. */
export const GLOBE_LAND_MASK =
  "AAAAAAAAAAAAQAICABAQgIAEBKAgIQGICAhAYEIDEBgYgMBGBiIwMZGMjIxkZCcjORkbyMtPRvo6" +
  "19H2nrf0db+r3b1u6uN3W7q43dTm7jd1cfuNzdx+6mN3G5q43cTG7jd1MbuNzcxu5mN3G5uY3czG" +
  "5jczMbmZycxuZmNzG5OY3Mzk5jcjMTmJycxuTmJzE5eYnMzk5icnMTmJycxOTnJzk5eYnIzk5ycn" +
  "OTnJy85OTnJzs5ednKzk52cnOznZy87OXnZzs5OdnKzt52cvOzlZy87OVnZzs5ednKzl52cvOzlZ" +
  "y87OVnJzs5ednKzk52crOTlZy87OVnJzs5WcnKzlZycrOTnZys5ORnIzk5ecnIzlZycjOVnZys5O" +
  "RnKzk5OcrIzlZycjOVnJyc5WRnKzk5GYrOTkZiMjOVmJyMxWRnIzEZGYrMTk5isjMRmJyMxWQnJz" +
  "EZGYjMTkZishMRmIyMxGQmLzEZCYjMRlZiMhMXmIysxGQnKzEZCYjMRlZiMhMVmIykxOQnKzEZSY" +
  "rMRlJicpMVmIykxWUjKTE5SYrORlJispMVnIyk5WUjKTlZSYrORlJyspEUnKCk5WUiKTlBSYrOQF" +
  "JygpEUnKCk5SUiKTlBSIrOVFJygpEUnKCkRQUqKTlBSIpOVFJygpEUnKCkRQUqKTlBSIoOVFIygp" +
  "UUHKCkRQUqKDlBSooOVFIigpUUHKClRUUqKBlRSooOVFIiopUUDKClRUEqKBlBSooCUFCggJUUDK" +
  "ClRUEqKBhBSooCUFCggJUUDCClRQEoKFhASooCEFCggJUUBCClRQEIKFBASooCEFKggJQUJCAlRQ" +
  "EIKGBASgoCEFKggIQUNCAlRQEIKGBAQgoCEFKCgIQUNCAlBQEIKEBAQgoaEBKCgIQUNCAlBQEIKU" +
  "BAQgoaEBKCgIQUNCAhBUUIKUBAQgqaEBKSoIQVJCAhJUUICUlQQgqaEBCSooQFJCghJUUIC0lQQg" +
  "KSEBKSooQFJCghBUUKCklQQgKSFBCSooQFJCghAUEKC0lQQgKSFFSCoIQFJKggAUEKCklQQgKSVF" +
  "QAoIQFJKggAUEKKgFQQgKCVBQAoIUVBKggAUEKKgBQQgqCVBAAoIUVAKggBUEKKgFQQoqAVBACoI" +
  "UVAKigBUAKKgFQQoqAVFACoAUVAKigRUAKKgFQQoqAVFACoAUVAKggRUQKKgFQAoqIVFQiogUVEK" +
  "gJRUQKKiFQAoqIVBQiogUVEKgJRUQKCjFQEoKIVARgoiUVEKgJQUQKCjFQEoKIVARgoiUFGKgJQU" +
  "QKCjBQEoKIFATgogUFGCgJQUQKAjBQEoKIFASgoAUFGCgJQUAKAjBQAoKIFASgoAUBGCgJQUAKAl" +
  "BQAoKAFASgoAUBCCgBQUAKAlBQAoCEFESgogUBCCiBQUAKIlBRAoCEFECgogUVKCiBQEAKIlBRAo" +
  "iEFECgIgUVKCiBREAKKFBRAoqEFECgIgUUKCiBREAKKFARAoqUFECiIAUUKCiBREAKIFERAooUFE" +
  "CiIAUUKIiBRQAKIFERAooUFECiIAUUKIiBRQgKIFERAooURECiAAUQKIiBRQgqIFEBAooURECigB" +
  "UQKIiBRQgiIFEBCogURECighUQKICBRAoiIFEBCogUQECihhEQKICFRAoiIFEBCogUQECiBxEQKI" +
  "CFRAogIFEBCIgUQEKiBRAQKICFRAogIFEBiIgUQEKiBRAQKICERAogIFEAiAgUQEIiBRAQKICERA" +
  "ogIVECiAgUQEIiBRAQKIDEBAogIRECiAgUQEICBRAQKIBEBAoAIRECgAgUAGICBQAQCABABAIAIQ" +
  "ECgAgEACACAQAQAABABAIAEAAAgAgEACBCAQAQAABAhAIAEAAAgAgAACBCAQAIAABABAAAECAAgA" +
  "AAACBAAAAIAABAAAAAECAAAAQAACAAAAAIAABABAAAEAAAAAQAACACAAAIAAAAAgAAEAAAAAQIAA" +
  "AAAgAIAAAAAgQAAAAAAAQAAAAAAgAIAAAAAgAAAAAAAAQAAAABAAAAAAAAAgAAAAAAAAQAAAABAA" +
  "AAAAAAAgAAAACAAAAAAAABAAAAAAAAAAAAAACAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAQAAAABAAAIAAAAAgEBAAiIQEZCIhARkISMpGQlIykZWUrKXlbS9re3tb297e1vb2t7e9" +
  "vf3v7+9/f/v//////////////////////////////////////////w==";
