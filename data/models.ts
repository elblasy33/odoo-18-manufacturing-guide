export type RawMaterial = {
  id: string;
  name: string;
  uom: string;
  costPerUnit: number;
};

export type WorkCenter = {
  id: string;
  name: string;
  machineRatePerHour: number;
};

export type Operation = {
  id: string;
  name: string;
  workCenterId: string;
  plannedMinutes: number;
};

export type BomItem = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  uom: string;
  type: "raw" | "semi" | "final";
};

export type CostStage = {
  stage: string;
  materials: number;
  labor: number;
  machine: number;
  overhead: number;
};

export const rawMaterials: RawMaterial[] = [
  { id: "RM-Pigment", name: "صبغة أساسية", uom: "كجم", costPerUnit: 85 },
  { id: "RM-Resin", name: "راتنج أكريليك", uom: "كجم", costPerUnit: 120 },
  { id: "RM-Solvent", name: "مذيب", uom: "لتر", costPerUnit: 35 },
  { id: "RM-Additive", name: "مضافات جودة", uom: "كجم", costPerUnit: 150 }
];

export const workCenters: WorkCenter[] = [
  { id: "WC-Mix", name: "خلاط رئيسي", machineRatePerHour: 180 },
  { id: "WC-Disp", name: "موزّع سريع", machineRatePerHour: 220 },
  { id: "WC-Grind", name: "طاحونة خرز", machineRatePerHour: 260 },
  { id: "WC-QC", name: "معمل الجودة", machineRatePerHour: 200 },
  { id: "WC-Fill", name: "خط التعبئة", machineRatePerHour: 240 }
];

export const pasteOperations: Operation[] = [
  { id: "OP-Mix", name: "خلط مبدئي", workCenterId: "WC-Mix", plannedMinutes: 40 },
  { id: "OP-Disp", name: "تشتيت", workCenterId: "WC-Disp", plannedMinutes: 50 },
  { id: "OP-Grind", name: "طحن خرز", workCenterId: "WC-Grind", plannedMinutes: 60 }
];

export const finalPaintOperations: Operation[] = [
  { id: "OP-FMix", name: "خلط نهائي", workCenterId: "WC-Mix", plannedMinutes: 30 },
  { id: "OP-QC", name: "فحص جودة", workCenterId: "WC-QC", plannedMinutes: 45 },
  { id: "OP-Fill", name: "تعبئة", workCenterId: "WC-Fill", plannedMinutes: 50 }
];

export const bomPaste: BomItem[] = [
  { id: "BOM-Pigment", productId: "RM-Pigment", productName: "صبغة أساسية", quantity: 120, uom: "كجم", type: "raw" },
  { id: "BOM-Resin", productId: "RM-Resin", productName: "راتنج أكريليك", quantity: 80, uom: "كجم", type: "raw" },
  { id: "BOM-Additive", productId: "RM-Additive", productName: "مضافات جودة", quantity: 5, uom: "كجم", type: "raw" }
];

export const bomFinalPaint: BomItem[] = [
  { id: "BOM-Paste", productId: "SF-Paste", productName: "معجون صبغي (شبه منتج)", quantity: 200, uom: "كجم", type: "semi" },
  { id: "BOM-Solvent", productId: "RM-Solvent", productName: "مذيب", quantity: 50, uom: "لتر", type: "raw" },
  { id: "BOM-Resin-F", productId: "RM-Resin", productName: "راتنج أكريليك", quantity: 30, uom: "كجم", type: "raw" }
];

export const costStages: CostStage[] = [
  { stage: "معجون الصبغة", materials: 16000, labor: 1400, machine: 1800, overhead: 900 },
  { stage: "دهان نهائي", materials: 8000, labor: 1200, machine: 1600, overhead: 700 }
];

export const pasteVsPaint = [
  { name: "معجون", value: 20100 },
  { name: "دهان نهائي", value: 11500 }
];
