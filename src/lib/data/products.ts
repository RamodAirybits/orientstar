

import ft30220LPT from "@/assets/ft-302-20L-PT.png";
import ft30220LSS from "@/assets/FT-302-20L-SS.png";
import ft60330LSS from "@/assets/FT-603-30L-SS.png";
import ft30960LSS from "@/assets/FT-309-60L-SS.png";
import ft301100LSS from "@/assets/FT-301-100L-SS.png";
import ftC2100 from "@/assets/FT-C2-100.png";

import img76 from "@/assets/76.png";
import img80 from "@/assets/80.png";
import img89 from "@/assets/89.png";
import img74 from "@/assets/74.png";
import img75 from "@/assets/75.png";
import img4 from "@/assets/4.png";
import img6 from "@/assets/6.png";
import img7 from "@/assets/7.png";

import ct13322 from "@/assets/CT13322.png";
import ct13504_100 from "@/assets/CT13504-100.png";
import ct13504_115 from "@/assets/CT13504-115.png";
import ct13288 from "@/assets/CT13288.png";
import ct13289 from "@/assets/CT13289.png";
import ct13300 from "@/assets/CT13300.png";
import ct13070 from "@/assets/CT13070.png";
import ct13302 from "@/assets/CT13302.png";
import ct13551_110 from "@/assets/CT13551-110.png";
import ct10125 from "@/assets/CT10125.png";
import ct10126 from "@/assets/CT10126.png";
import ct10126klc from "@/assets/CT10126 KLC.png";
import ct10128 from "@/assets/CT10128.png";
import ct10065 from "@/assets/CT10065.png";
import ct10077 from "@/assets/CT10077.png";
import ct10032 from "@/assets/CT10032.png";
import ct12001 from "@/assets/CT12001.png";
import ct12018 from "@/assets/CT12018.png";

import ct21053lh from "@/assets/CT21053LH.png";
import ct21055l from "@/assets/CT21055L.png";
import ct21056l from "@/assets/CT21056L.png";
import ct13428 from "@/assets/CT13428.png";
import ct18054 from "@/assets/CT18054.png";
import ct18032 from "@/assets/CT18032.png";
import ct18118bmc from "@/assets/CT18118 BMC.png";
import ct18208bmc from "@/assets/CT18208 BMC.png";
import ct18024 from "@/assets/CT18024.png";
import ct11001 from "@/assets/CT11001.png";
import ct11002 from "@/assets/CT11002.png";
import ct15189 from "@/assets/CT15189.png";
import ct13332 from "@/assets/CT13332.png";
import ct13333 from "@/assets/CT13333.png";
import ct1513 from "@/assets/CT1513.png";
import ct15188_185 from "@/assets/CT15188-185.png";
import ct14019 from "@/assets/CT14019.png";
import ct13307 from "@/assets/CT13307.png";
import ct10049 from "@/assets/CT10049.png";
import ct17002 from "@/assets/CT17002.png";
import ct19007 from "@/assets/CT19007.png";
import ct13400 from "@/assets/CT13400.png";
import ct15228_110a from "@/assets/CT15228-110 A.png";
import ct15194 from "@/assets/CT15194.png";
import ct15208 from "@/assets/CT15208.png";
import ct15209 from "@/assets/CT15209.png";
import ct38097 from "@/assets/CT38097.png";
import ct38106 from "@/assets/CT38106.png";
import ct44030 from "@/assets/CT44030.png";
import caxw_ma1 from "@/assets/CAXW-MA1.png";
import caxw_ma2 from "@/assets/CAXW-MA2.png";

export type ProductCategory =
  | "power"
  | "generators"
  | "welding"
  | "compressors"
  | "pumps"
  | "vacuum"
  | "blower"
  | "hoist"
  | "pallet"
  | "cutter"
  | "crown"
  | "garden"
  | "hand";

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  brand: string;
  cat: ProductCategory;
  specs: string[];
  tag?: string;
  img: string;
  createdAt: string;
}

// ── Seed data ────────────────────────────────────────────────────────────────
const SEED_PRODUCTS: ProductItem[] = [
  // ── CROWN Tools (Batch 2) ───────────────────────────────────────────
  {
    id: "prod-crown-ct21053lh",
    code: "CT21053LH",
    name: "Cordless Drill 12V",
    brand: "CROWN",
    cat: "crown",
    specs: ["12V Battery", "0.8-10MM Chuck Capacity", "Cordless Convenience"],
    tag: "Best seller",
    img: ct21053lh,
    createdAt: "2026-02-25T08:00:00Z",
  },
  {
    id: "prod-crown-ct21055l",
    code: "CT21055L",
    name: "Cordless Drill 14.4V",
    brand: "CROWN",
    cat: "crown",
    specs: ["14.4V Battery", "High Torque Performance", "Keyless Chuck"],
    tag: "New",
    img: ct21055l,
    createdAt: "2026-02-25T08:01:00Z",
  },
  {
    id: "prod-crown-ct21056l",
    code: "CT21056L",
    name: "Cordless Drill 18V",
    brand: "CROWN",
    cat: "crown",
    specs: ["18V Power Battery", "Heavy Duty Drilling", "Variable Speed"],
    tag: "Hot",
    img: ct21056l,
    createdAt: "2026-02-25T08:02:00Z",
  },
  {
    id: "prod-crown-ct13428",
    code: "CT13428",
    name: "Rotary Grinder 300W",
    brand: "CROWN",
    cat: "crown",
    specs: ["300W Motor", "6.5MM Capacity", "High Speed Precision"],
    img: ct13428,
    createdAt: "2026-02-25T08:03:00Z",
  },
  {
    id: "prod-crown-ct18054",
    code: "CT18054",
    name: "Rotary Hammer (SDS PLUS) 850W",
    brand: "CROWN",
    cat: "crown",
    specs: ["850W Motor", "26MM Drilling Capacity", "SDS PLUS Chuck"],
    tag: "Best seller",
    img: ct18054,
    createdAt: "2026-02-25T08:04:00Z",
  },
  {
    id: "prod-crown-ct18032",
    code: "CT18032",
    name: "Rotary Hammer (SDS PLUS) 850W",
    brand: "CROWN",
    cat: "crown",
    specs: ["850W Motor", "26MM Drilling Capacity", "SDS PLUS Chuck"],
    img: ct18032,
    createdAt: "2026-02-25T08:05:00Z",
  },
  {
    id: "prod-crown-ct18118bmc",
    code: "CT18118 BMC",
    name: "Rotary Hammer (SDS MAX) 1250W",
    brand: "CROWN",
    cat: "crown",
    specs: ["1250W Power", "10J Impact Energy", "SDS MAX Heavy Duty"],
    tag: "Heavy Duty",
    img: ct18118bmc,
    createdAt: "2026-02-25T08:06:00Z",
  },
  {
    id: "prod-crown-ct18208bmc",
    code: "CT18208 BMC",
    name: "Mini Rotary Hammer 1300W",
    brand: "CROWN",
    cat: "crown",
    specs: ["1300W Power", "12J Impact Energy", "Compact BMC Case"],
    tag: "Hot",
    img: ct18208bmc,
    createdAt: "2026-02-25T08:07:00Z",
  },
  {
    id: "prod-crown-ct18024",
    code: "CT18024",
    name: "Demolition Breaker 1700W",
    brand: "CROWN",
    cat: "crown",
    specs: ["1700W Power", "45J Impact Energy", "1300bpm Heavy Demolition"],
    tag: "Heavy Duty",
    img: ct18024,
    createdAt: "2026-02-25T08:08:00Z",
  },
  {
    id: "prod-crown-ct11001",
    code: "CT11001",
    name: "Router 2100W",
    brand: "CROWN",
    cat: "crown",
    specs: ["2100W High Power", "13MM (1/2\") Collet Size", "Precision Depth Adjustment"],
    img: ct11001,
    createdAt: "2026-02-25T08:09:00Z",
  },
  {
    id: "prod-crown-ct11002",
    code: "CT11002",
    name: "Router 1400W",
    brand: "CROWN",
    cat: "crown",
    specs: ["1400W Motor", "13MM (1/2\") Collet Size", "Ergonomic Handles"],
    img: ct11002,
    createdAt: "2026-02-25T08:10:00Z",
  },
  {
    id: "prod-crown-ct15189",
    code: "CT15189",
    name: "Jig Saw 710W",
    brand: "CROWN",
    cat: "crown",
    specs: ["710W Motor", "85MM Cutting Depth", "Pendulum Action"],
    img: ct15189,
    createdAt: "2026-02-25T08:11:00Z",
  },
  {
    id: "prod-crown-ct13332",
    code: "CT13332",
    name: "Bench Grinder 6\"",
    brand: "CROWN",
    cat: "crown",
    specs: ["250W Motor", "150MM Wheel Size", "Eye Shield Protection"],
    img: ct13332,
    createdAt: "2026-02-25T08:12:00Z",
  },
  {
    id: "prod-crown-ct13333",
    code: "CT13333",
    name: "Bench Grinder 8\"",
    brand: "CROWN",
    cat: "crown",
    specs: ["350W Motor", "200MM Wheel Size", "Dual Grinding Wheels"],
    tag: "Popular",
    img: ct13333,
    createdAt: "2026-02-25T08:13:00Z",
  },
  {
    id: "prod-crown-ct1513",
    code: "CT1513",
    name: "Reciprocating Saw 1010W",
    brand: "CROWN",
    cat: "crown",
    specs: ["1010W Power", "28MM Stroke Length", "Quick Blade Change"],
    tag: "Hot",
    img: ct1513,
    createdAt: "2026-02-25T08:14:00Z",
  },
  {
    id: "prod-crown-ct15188-185",
    code: "CT15188-185",
    name: "Circular Saw 7\" (1500W)",
    brand: "CROWN",
    cat: "crown",
    specs: ["1500W Power", "185MM Blade Size", "Adjustable Bevel & Depth"],
    tag: "Best seller",
    img: ct15188_185,
    createdAt: "2026-02-25T08:15:00Z",
  },
  {
    id: "prod-crown-ct14019",
    code: "CT14019",
    name: "Power Planer 710W",
    brand: "CROWN",
    cat: "crown",
    specs: ["710W Motor", "82x2.5MM Planing Width/Depth", "High Speed Steel Blades"],
    img: ct14019,
    createdAt: "2026-02-25T08:16:00Z",
  },
  {
    id: "prod-crown-ct13307",
    code: "CT13307",
    name: "Die Grinder 600W",
    brand: "CROWN",
    cat: "crown",
    specs: ["600W Motor", "6MM Collet Size", "High RPM Deburring"],
    img: ct13307,
    createdAt: "2026-02-25T08:17:00Z",
  },
  {
    id: "prod-crown-ct10049",
    code: "CT10049",
    name: "Electric Mixer 1100W",
    brand: "CROWN",
    cat: "crown",
    specs: ["1100W Motor", "120MM Paddle Diameter", "Heavy Duty Mixing"],
    img: ct10049,
    createdAt: "2026-02-25T08:18:00Z",
  },
  {
    id: "prod-crown-ct17002",
    code: "CT17002",
    name: "Air Blower 550W",
    brand: "CROWN",
    cat: "crown",
    specs: ["550W Motor", "3.5 m³/min Air Volume", "Dual Vacuum/Blower"],
    img: ct17002,
    createdAt: "2026-02-25T08:19:00Z",
  },
  {
    id: "prod-crown-ct19007",
    code: "CT19007",
    name: "Heat Gun 2000W",
    brand: "CROWN",
    cat: "crown",
    specs: ["2000W Power", "Dual Temperature Control", "Overheat Protection"],
    img: ct19007,
    createdAt: "2026-02-25T08:20:00Z",
  },
  {
    id: "prod-crown-ct13400",
    code: "CT13400",
    name: "Finish Sander 220W",
    brand: "CROWN",
    cat: "crown",
    specs: ["220W Motor", "187x90MM Pad Size", "Dust Extraction Port"],
    img: ct13400,
    createdAt: "2026-02-25T08:21:00Z",
  },
  {
    id: "prod-crown-ct15228-110a",
    code: "CT15228-110 A",
    name: "Marble Saw 4\" (1300W)",
    brand: "CROWN",
    cat: "crown",
    specs: ["1300W Motor", "110MM Blade Size", "Tile & Stone Cutting"],
    tag: "Popular",
    img: ct15228_110a,
    createdAt: "2026-02-25T08:22:00Z",
  },
  {
    id: "prod-crown-ct15194",
    code: "CT15194",
    name: "Cut Off Saw 14\" (2200W)",
    brand: "CROWN",
    cat: "crown",
    specs: ["2200W Heavy Duty", "355MM Wheel Size", "Metal Cutting Chop Saw"],
    tag: "Heavy Duty",
    img: ct15194,
    createdAt: "2026-02-25T08:23:00Z",
  },
  {
    id: "prod-crown-ct15208",
    code: "CT15208",
    name: "Miter Saw 10\" (1800W)",
    brand: "CROWN",
    cat: "crown",
    specs: ["1800W Motor", "255MM Blade Diameter", "Precision Miter Angles"],
    img: ct15208,
    createdAt: "2026-02-25T08:24:00Z",
  },
  {
    id: "prod-crown-ct15209",
    code: "CT15209",
    name: "Table Saw With Legs 1800W",
    brand: "CROWN",
    cat: "crown",
    specs: ["1800W Power", "255MM Blade Diameter", "Includes Sturdy Legs"],
    tag: "Heavy Duty",
    img: ct15209,
    createdAt: "2026-02-25T08:25:00Z",
  },
  {
    id: "prod-crown-ct38097",
    code: "CT38097",
    name: "Pneumatic Grease Injector 12L",
    brand: "CROWN",
    cat: "crown",
    specs: ["12L Tank Capacity", "6-8 BAR Air Pressure", "High Pressure Grease Gun"],
    img: ct38097,
    createdAt: "2026-02-25T08:26:00Z",
  },
  {
    id: "prod-crown-ct38106",
    code: "CT38106",
    name: "Air Brad Nailer",
    brand: "CROWN",
    cat: "crown",
    specs: ["15-50MM Nail Length", "70-110 PSI Pressure", "Lightweight Aluminum Body"],
    tag: "New",
    img: ct38106,
    createdAt: "2026-02-25T08:27:00Z",
  },
  {
    id: "prod-crown-ct44030",
    code: "CT44030",
    name: "Digital Laser Distance Meter 80M",
    brand: "CROWN",
    cat: "crown",
    specs: ["80M Range", "High Precision Digital Display", "Compact Ergonomic Design"],
    tag: "Precision",
    img: ct44030,
    createdAt: "2026-02-25T08:28:00Z",
  },
  {
    id: "prod-crown-caxw-ma1",
    code: "CAXW-MA1",
    name: "Welding Helmet (Auto Darkening)",
    brand: "CROWN",
    cat: "crown",
    specs: ["Auto Darkening Filter", "Solar Powered & Battery", "High Definition View"],
    img: caxw_ma1,
    createdAt: "2026-02-25T08:29:00Z",
  },
  {
    id: "prod-crown-caxw-ma2",
    code: "CAXW-MA2",
    name: "Welding Helmet (Auto Darkening)",
    brand: "CROWN",
    cat: "crown",
    specs: ["Auto Darkening Filter", "Professional Arc & MIG Shield", "Adjustable Shade"],
    img: caxw_ma2,
    createdAt: "2026-02-25T08:30:00Z",
  },

  // ── CROWN Tools (Batch 1) ───────────────────────────────────────────
  {
    id: "prod-crown-ct13322",
    code: "CT13322",
    name: "4\" Angle Grinder (Back Switch)",
    brand: "CROWN",
    cat: "crown",
    specs: ["600W Power", "100MM Disc Size", "Back Switch Safety"],
    tag: "Best seller",
    img: ct13322,
    createdAt: "2026-02-24T08:00:00Z",
  },
  {
    id: "prod-crown-ct13504-100",
    code: "CT13504-100",
    name: "4\" Angle Grinder (Back Switch)",
    brand: "CROWN",
    cat: "crown",
    specs: ["860W Heavy Duty", "100MM Disc Size", "Back Switch Safety"],
    tag: "Hot",
    img: ct13504_100,
    createdAt: "2026-02-24T08:01:00Z",
  },
  {
    id: "prod-crown-ct13504-115",
    code: "CT13504-115",
    name: "4.5\" Angle Grinder (Back Switch)",
    brand: "CROWN",
    cat: "crown",
    specs: ["860W Power", "115MM Disc Size", "Back Switch Safety"],
    img: ct13504_115,
    createdAt: "2026-02-24T08:02:00Z",
  },
  {
    id: "prod-crown-ct13288",
    code: "CT13288",
    name: "4\" Angle Grinder (Long Handle)",
    brand: "CROWN",
    cat: "crown",
    specs: ["860W Power", "100MM Disc Size", "Ergonomic Long Handle"],
    tag: "Popular",
    img: ct13288,
    createdAt: "2026-02-24T08:03:00Z",
  },
  {
    id: "prod-crown-ct13289",
    code: "CT13289",
    name: "4.5\" Angle Grinder (Long Handle)",
    brand: "CROWN",
    cat: "crown",
    specs: ["860W Power", "115MM Disc Size", "Ergonomic Long Handle"],
    img: ct13289,
    createdAt: "2026-02-24T08:04:00Z",
  },
  {
    id: "prod-crown-ct13300",
    code: "CT13300",
    name: "7\" Angle Grinder (Long Handle)",
    brand: "CROWN",
    cat: "crown",
    specs: ["1300W High Torque", "180MM Disc Size", "Long Handle Design"],
    tag: "Heavy Duty",
    img: ct13300,
    createdAt: "2026-02-24T08:05:00Z",
  },
  {
    id: "prod-crown-ct13070",
    code: "CT13070",
    name: "9\" Angle Grinder (Long Handle)",
    brand: "CROWN",
    cat: "crown",
    specs: ["2200W Professional Power", "230MM Large Disc", "Long Handle Design"],
    tag: "Heavy Duty",
    img: ct13070,
    createdAt: "2026-02-24T08:06:00Z",
  },
  {
    id: "prod-crown-ct13302",
    code: "CT13302",
    name: "7\" Polisher (Long Handle)",
    brand: "CROWN",
    cat: "crown",
    specs: ["1300W Power", "180MM Polishing Pad", "Variable Speed Control"],
    tag: "New",
    img: ct13302,
    createdAt: "2026-02-24T08:07:00Z",
  },
  {
    id: "prod-crown-ct13551-110",
    code: "CT13551-110",
    name: "Burnishing Grinder",
    brand: "CROWN",
    cat: "crown",
    specs: ["1400W High Power Motor", "110MM Wheel Width", "Surface Finishing"],
    tag: "Specialized",
    img: ct13551_110,
    createdAt: "2026-02-24T08:08:00Z",
  },
  {
    id: "prod-crown-ct10125",
    code: "CT10125",
    name: "Electric Drill 300W",
    brand: "CROWN",
    cat: "crown",
    specs: ["300W Motor", "6.5MM Chuck Capacity", "Compact & Light"],
    img: ct10125,
    createdAt: "2026-02-24T08:09:00Z",
  },
  {
    id: "prod-crown-ct10126",
    code: "CT10126",
    name: "Electric Drill 400W",
    brand: "CROWN",
    cat: "crown",
    specs: ["400W Motor", "10MM Keyed Chuck", "Reversible Control"],
    img: ct10126,
    createdAt: "2026-02-24T08:10:00Z",
  },
  {
    id: "prod-crown-ct10126-klc",
    code: "CT10126 KLC",
    name: "Electric Drill (Keyless Chuck)",
    brand: "CROWN",
    cat: "crown",
    specs: ["400W Motor", "10MM Keyless Chuck", "Quick Bit Swap"],
    tag: "Convenient",
    img: ct10126klc,
    createdAt: "2026-02-24T08:11:00Z",
  },
  {
    id: "prod-crown-ct10128",
    code: "CT10128",
    name: "Impact Drill 600W",
    brand: "CROWN",
    cat: "crown",
    specs: ["600W Impact Motor", "13MM Chuck Capacity", "Dual Mode: Drill/Impact"],
    tag: "Best seller",
    img: ct10128,
    createdAt: "2026-02-24T08:12:00Z",
  },
  {
    id: "prod-crown-ct10065",
    code: "CT10065",
    name: "Impact Drill 600W Heavy Duty",
    brand: "CROWN",
    cat: "crown",
    specs: ["600W Motor", "13MM Chuck Capacity", "Impact Masonry Drilling"],
    img: ct10065,
    createdAt: "2026-02-24T08:13:00Z",
  },
  {
    id: "prod-crown-ct10077",
    code: "CT10077",
    name: "Impact Drill 810W",
    brand: "CROWN",
    cat: "crown",
    specs: ["810W High Power Motor", "13MM Chuck Capacity", "Variable Speed Impact"],
    tag: "Hot",
    img: ct10077,
    createdAt: "2026-02-24T08:14:00Z",
  },
  {
    id: "prod-crown-ct10032",
    code: "CT10032",
    name: "Impact Drill 1050W",
    brand: "CROWN",
    cat: "crown",
    specs: ["1050W Industrial Power", "16MM Heavy Duty Chuck", "High Impact Mechanism"],
    tag: "Industrial",
    img: ct10032,
    createdAt: "2026-02-24T08:15:00Z",
  },
  {
    id: "prod-crown-ct12001",
    code: "CT12001",
    name: "Screw Drill 710W",
    brand: "CROWN",
    cat: "crown",
    specs: ["710W Power", "6MM Screwdriver Capacity", "High Speed Precision"],
    img: ct12001,
    createdAt: "2026-02-24T08:16:00Z",
  },
  {
    id: "prod-crown-ct12018",
    code: "CT12018",
    name: "Impact Wrench 900W",
    brand: "CROWN",
    cat: "crown",
    specs: ["900W Powerful Motor", "1 1/2\" Drive Size", "High Torque Bolt Fastening"],
    tag: "Heavy Duty",
    img: ct12018,
    createdAt: "2026-02-24T08:17:00Z",
  },

  // ── FLINT Electric Hoists ───────────────────────────────────────────────
  {
    id: "prod-flint-1000",
    code: "FT-1000",
    name: "Electric Hoist (500/1000 KGS)",
    brand: "FLINT",
    cat: "hoist",
    specs: ["500/1000 KGS Capacity", "10M/20M Height", "1.6KW Motor"],
    tag: "New",
    img: img76,
    createdAt: "2026-02-20T08:00:00Z",
  },
  {
    id: "prod-flint-1200",
    code: "FT-1200",
    name: "Electric Hoist (600/1200 KGS)",
    brand: "FLINT",
    cat: "hoist",
    specs: ["600/1200 KGS Capacity", "15M/30M Height", "1.6KW Motor"],
    tag: "New",
    img: img76,
    createdAt: "2026-02-20T08:01:00Z",
  },
  {
    id: "prod-flint-1500",
    code: "FT-1500",
    name: "Electric Hoist (750/1500 KGS)",
    brand: "FLINT",
    cat: "hoist",
    specs: ["750/1500 KGS Capacity", "10M/20M Height", "1.8KW Motor"],
    tag: "Hot",
    img: img76,
    createdAt: "2026-02-20T08:02:00Z",
  },
  {
    id: "prod-flint-2000",
    code: "FT-2000",
    name: "Electric Hoist (1000/2000 KGS)",
    brand: "FLINT",
    cat: "hoist",
    specs: ["1000/2000 KGS Capacity", "10M/20M Height", "4.0KW Motor"],
    tag: "Heavy Duty",
    img: img76,
    createdAt: "2026-02-20T08:03:00Z",
  },

  // ── FLINT Hand Pallet Trucks ─────────────────────────────────────────────
  {
    id: "prod-flint-10020",
    code: "FT-10020",
    name: "Hand Pallet Truck 2T (22\" x 46\")",
    brand: "FLINT",
    cat: "pallet",
    specs: ["2 Ton Capacity", "22\" x 46\" Dimensions", "Nylon Wheel"],
    tag: "Best seller",
    img: img80,
    createdAt: "2026-02-20T08:04:00Z",
  },
  {
    id: "prod-flint-10030",
    code: "FT-10030",
    name: "Hand Pallet Truck 3T (22\" x 46\")",
    brand: "FLINT",
    cat: "pallet",
    specs: ["3 Ton Capacity", "22\" x 46\" Dimensions", "Nylon Wheel"],
    tag: "Heavy Duty",
    img: img80,
    createdAt: "2026-02-20T08:05:00Z",
  },
  {
    id: "prod-flint-10021",
    code: "FT-10021",
    name: "Hand Pallet Truck 2T (27.5\" x 49\")",
    brand: "FLINT",
    cat: "pallet",
    specs: ["2 Ton Capacity", "27.5\" x 49\" Dimensions", "Nylon Wheel"],
    tag: "New",
    img: img80,
    createdAt: "2026-02-20T08:06:00Z",
  },

  // ── FLINT Tile Cutters ───────────────────────────────────────────────────
  {
    id: "prod-flint-tc2",
    code: "FT-TC-2",
    name: "Tile Cutter Rod Type 600mm",
    brand: "FLINT",
    cat: "cutter",
    specs: ["Rod Type", "600mm (2\") Capacity", "Heavy Duty Base"],
    tag: "New",
    img: img89,
    createdAt: "2026-02-20T08:07:00Z",
  },
  {
    id: "prod-flint-tc4",
    code: "FT-TC-4",
    name: "Tile Cutter Rod Type 1200mm",
    brand: "FLINT",
    cat: "cutter",
    specs: ["Rod Type", "1200mm (4\") Capacity", "Precision Rail"],
    tag: "Hot",
    img: img89,
    createdAt: "2026-02-20T08:08:00Z",
  },

  // ── FLINT Chain Blocks & Lever Hoists ──────────────────────────────────
  {
    id: "prod-flint-20023",
    code: "FT-20023",
    name: "Chain Block H/D 2T x 3M",
    brand: "FLINT",
    cat: "hoist",
    specs: ["Heavy Duty (H/D)", "2 Ton Capacity", "3M Chain Length"],
    img: img74,
    createdAt: "2026-02-20T08:09:00Z",
  },
  {
    id: "prod-flint-20025",
    code: "FT-20025",
    name: "Chain Block H/D 2T x 5M",
    brand: "FLINT",
    cat: "hoist",
    specs: ["Heavy Duty (H/D)", "2 Ton Capacity", "5M Chain Length"],
    img: img74,
    createdAt: "2026-02-20T08:10:00Z",
  },
  {
    id: "prod-flint-20033",
    code: "FT-20033",
    name: "Chain Block H/D 3T x 3M",
    brand: "FLINT",
    cat: "hoist",
    specs: ["Heavy Duty (H/D)", "3 Ton Capacity", "3M Chain Length"],
    img: img74,
    createdAt: "2026-02-20T08:11:00Z",
  },
  {
    id: "prod-flint-20035",
    code: "FT-20035",
    name: "Chain Block H/D 3T x 5M",
    brand: "FLINT",
    cat: "hoist",
    specs: ["Heavy Duty (H/D)", "3 Ton Capacity", "5M Chain Length"],
    img: img74,
    createdAt: "2026-02-20T08:12:00Z",
  },
  {
    id: "prod-flint-20053",
    code: "FT-20053",
    name: "Chain Block H/D 5T x 3M",
    brand: "FLINT",
    cat: "hoist",
    specs: ["Heavy Duty (H/D)", "5 Ton Capacity", "3M Chain Length"],
    tag: "Heavy Duty",
    img: img74,
    createdAt: "2026-02-20T08:13:00Z",
  },
  {
    id: "prod-flint-20153",
    code: "FT-20153",
    name: "Lever Hoist 1.5T x 3M",
    brand: "FLINT",
    cat: "hoist",
    specs: ["1.5 Ton Capacity", "3M Chain Length", "Ergonomic Lever"],
    img: img75,
    createdAt: "2026-02-20T08:14:00Z",
  },

  // ── FLINT Centrifugal Pumps ─────────────────────────────────────────────
  {
    id: "prod-flint-qb60",
    code: "FT-QB60",
    name: "Centrifugal Pump 0.5HP (32m Head)",
    brand: "FLINT",
    cat: "pumps",
    specs: ["0.5HP / 0.37KW", "Brass Impeller", "Outlet 1\" x 1\"", "8m Suction, Head 32m"],
    img: img4,
    createdAt: "2026-02-20T08:15:00Z",
  },
  {
    id: "prod-flint-qb70",
    code: "FT-Qb70",
    name: "Centrifugal Pump 0.75HP (55m Head)",
    brand: "FLINT",
    cat: "pumps",
    specs: ["0.75HP / 0.55KW", "Brass Impeller", "Outlet 1\" x 1\"", "8m Suction, Head 55m"],
    img: img4,
    createdAt: "2026-02-20T08:16:00Z",
  },
  {
    id: "prod-flint-cpm130",
    code: "FT-cpm130",
    name: "Centrifugal Pump 0.5HP (20m Head)",
    brand: "FLINT",
    cat: "pumps",
    specs: ["0.5HP / 0.37KW", "Brass Impeller", "Outlet 1\" x 1\"", "8m Suction, Head 20m"],
    img: img6,
    createdAt: "2026-02-20T08:17:00Z",
  },
  {
    id: "prod-flint-cpm158",
    code: "FT-cpm158",
    name: "Centrifugal Pump 1HP (30m Head)",
    brand: "FLINT",
    cat: "pumps",
    specs: ["1HP / 0.75KW", "Brass Impeller", "Outlet 1\" x 1\"", "8m Suction, Head 30m"],
    img: img6,
    createdAt: "2026-02-20T08:18:00Z",
  },
  {
    id: "prod-flint-cpm180",
    code: "FT-cpm180",
    name: "Centrifugal Pump 1.5HP (36m Head)",
    brand: "FLINT",
    cat: "pumps",
    specs: ["1.5HP / 1.1KW", "Brass Impeller", "Outlet 1\" x 1\"", "8m Suction, Head 36m"],
    tag: "Hot",
    img: img6,
    createdAt: "2026-02-20T08:19:00Z",
  },
  {
    id: "prod-flint-hgam80",
    code: "FT-hgam80",
    name: "Centrifugal Pump 2HP (20m Head)",
    brand: "FLINT",
    cat: "pumps",
    specs: ["2HP / 1.50KW", "Brass Impeller", "Outlet 2\" x 2\"", "8m Suction, Head 20m"],
    tag: "High Flow",
    img: img7,
    createdAt: "2026-02-20T08:20:00Z",
  },

  // ── FT Vacuum Cleaners & Blowers ─────────────────────────────────────────
  {
    id: "prod-ft-1",
    code: "FT-302-20L-PT",
    name: "Vacuum Cleaner 20L (PT Body)",
    brand: "FT",
    cat: "vacuum",
    specs: ["Wet & Dry (W/D) 20L", "1200W Power", "17kpa Suction", "PT Body"],
    tag: "New",
    img: ft30220LPT,
    createdAt: "2026-02-01T08:00:00Z",
  },
  {
    id: "prod-ft-2",
    code: "FT-302-20L-SS",
    name: "Vacuum Cleaner 20L (SS Body)",
    brand: "FT",
    cat: "vacuum",
    specs: ["Wet & Dry (W/D) 20L", "1200W Power", "17kpa Suction", "Stainless Steel (SS) Body"],
    tag: "New",
    img: ft30220LSS,
    createdAt: "2026-02-02T08:00:00Z",
  },
  {
    id: "prod-ft-3",
    code: "FT-603-30L-SS",
    name: "Vacuum Cleaner 30L (SS Body)",
    brand: "FT",
    cat: "vacuum",
    specs: ["Wet & Dry (W/D) 30L", "1400W Power", "19kpa Suction", "Stainless Steel (SS) Body"],
    tag: "New",
    img: ft60330LSS,
    createdAt: "2026-02-03T08:00:00Z",
  },
  {
    id: "prod-ft-4",
    code: "FT-309-60L-SS",
    name: "Vacuum Cleaner 60L (SS Body)",
    brand: "FT",
    cat: "vacuum",
    specs: ["Wet & Dry (W/D) 60L", "2400W Power", "19kpa Suction", "Stainless Steel (SS) Body"],
    tag: "Hot",
    img: ft30960LSS,
    createdAt: "2026-02-04T08:00:00Z",
  },
  {
    id: "prod-ft-5",
    code: "FT-301-100L-SS",
    name: "Vacuum Cleaner 100L (SS Body)",
    brand: "FT",
    cat: "vacuum",
    specs: ["Wet & Dry (W/D) 100L", "3000W Heavy Duty", "19kpa Suction", "Stainless Steel (SS) Body"],
    tag: "Best seller",
    img: ft301100LSS,
    createdAt: "2026-02-05T08:00:00Z",
  },
  {
    id: "prod-ft-6",
    code: "FT-C2-100",
    name: "Air Blower 100W",
    brand: "FT",
    cat: "blower",
    specs: ["100W Power", "13M/S Air Flow Speed", "Compact & Portable"],
    tag: "New",
    img: ftC2100,
    createdAt: "2026-02-06T08:00:00Z",
  },


];

const STORAGE_KEY = "orient_star_products_v6";

// ── Helpers ──────────────────────────────────────────────────────────────────
function loadFromStorage(): ProductItem[] {
  if (typeof window === "undefined") return SEED_PRODUCTS;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PRODUCTS));
    return SEED_PRODUCTS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return SEED_PRODUCTS;
  }
}

function saveToStorage(items: ProductItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
}

// ── Public API ───────────────────────────────────────────────────────────────
export function getAllProducts(): ProductItem[] {
  return loadFromStorage().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getProductsByCategory(cat: ProductCategory | "all"): ProductItem[] {
  const items = getAllProducts();
  if (cat === "all") return items;
  return items.filter((item) => item.cat === cat);
}

// ── Admin API ────────────────────────────────────────────────────────────────
export function adminCreateProduct(data: Omit<ProductItem, "id" | "createdAt">) {
  const items = loadFromStorage();
  const newItem: ProductItem = {
    ...data,
    id: `prod-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    createdAt: new Date().toISOString(),
  };
  saveToStorage([newItem, ...items]);
  return newItem;
}

export function adminUpdateProduct(id: string, data: Partial<Omit<ProductItem, "id" | "createdAt">>) {
  const items = loadFromStorage();
  const idx = items.findIndex((i) => i.id === id);
  if (idx > -1) {
    items[idx] = { ...items[idx], ...data };
    saveToStorage(items);
  }
}

export function adminDeleteProduct(id: string) {
  const items = loadFromStorage();
  saveToStorage(items.filter((i) => i.id !== id));
}

export function adminResetProductsToSeed() {
  saveToStorage(SEED_PRODUCTS);
}
