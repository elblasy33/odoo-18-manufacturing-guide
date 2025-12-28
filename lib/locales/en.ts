export const en = {
  // Navigation
  "nav.intro": "Introduction",
  "nav.masterData": "Master Data",
  "nav.planning": "Planning (MPS/MTO)",
  "nav.pastePhase": "Paste Production",
  "nav.finalPhase": "Final Product",
  "nav.traceability": "Traceability",
  "nav.costing": "Cost Analysis",

  // App
  "app.title": "Odoo 18 Manufacturing Guide",
  "app.subtitle": "Comprehensive Paint Industry Reference",
  "app.switchLang": "التحويل للعربية",

  // Hero
  "hero.badge": "Compatible with Odoo 18 Manufacturing",
  "hero.title.mo": "Manufacturing Order",
  "hero.title.wo": "Work Order",
  "hero.desc": "Interactive journey inside a paint factory: from raw material receipt, through paste production (semi-finished), to final product packaging.",
  "hero.subdesc_pre": "Understand how to manage",
  "hero.shop_floor": "Shop Floor App",
  "hero.subdesc_post": "intelligently.",
  "hero.start_tour": "Start Tour",
  "hero.view_components": "View Components",
  "hero.flow.raw": "Raw Materials",
  "hero.flow.paste": "Paste Mfg",
  "hero.flow.paint": "Final Paint",
  "hero.card.shop_floor": "Shop Floor",
  "hero.card.shop_floor_desc": "Real-time tracking from factory floor",
  "hero.card.cost": "Cost Tracking",
  "hero.card.cost_desc": "Accurate calculation of materials + labor",

  // Hero - Process Manufacturing Section
  "hero.process.title": "Why Paint Manufacturing is Different?",
  "hero.process.desc1": "The paint industry is characterized as Process Manufacturing, not Discrete. The biggest challenge lies in dealing with variable Formulas, Yield Loss, and Intermediate Products that must be stored and quality controlled before moving to the next stage.",
  "hero.process.desc2": "In this reference, we will build a complete manufacturing cycle on Odoo 18, starting from the 'pigment bag' to the 'packaged paint gallon', focusing on the critical separation between the Manufacturing Order (MO) as a financial/administrative container, and the Work Order (WO) as an execution tool.",

  // Disclaimer
  "hero.disclaimer": "⚠️ Important Notice",
  "hero.disclaimer.desc": "All numbers, values, and examples mentioned in this guide are for illustration and explanation purposes only, and do not necessarily represent actual values or real industry standards.",

  // Intro
  "intro.title": "Introduction: Why Paint Industry is Different?",
  "intro.desc1": "The paint industry is characterized as Process Manufacturing, not Discrete. The biggest challenge lies in dealing with variable Formulas, Yield Loss, and Intermediate Products that must be stored and quality controlled before moving to the next stage.",
  "intro.desc2": "In this reference, we will build a complete manufacturing cycle on Odoo 18, starting from the 'pigment bag' to the 'packaged paint gallon', focusing on the critical separation between the Manufacturing Order (MO) as a financial/administrative container, and the Work Order (WO) as an execution tool for the worker.",

  // Master Data
  "master.title": "Master Data",
  "master.products.title": "1. Product Structure",
  "master.products.desc": "In paint factories, we don't just deal with 'raw materials' and 'finished goods'. There is a critical layer in between called Semi-Finished Goods, such as Paste or Base Compound.",
  "master.raw": "Raw Materials",
  "master.semi": "Semi-Finished (Paste)",
  "master.final": "Finished Product (Paint)",
  "master.uom.title": "2. Dual Units of Measure (UoM)",
  "master.uom.desc": "One of the biggest challenges is buying raw materials in Kilograms (Kg) or Tons, using them in production, and then selling the finished product in Gallons or Liters.",
  "master.uom.tip": "Odoo 18 Tip: Make sure to enable 'Units of Measure' in settings. For liquid raw materials (like solvents), you might need to use Kg as the main storage unit to avoid density and volume change issues due to temperature, while Gallon is only a sales unit.",
  "master.bom.title": "3. Bills of Materials (BOMs) & Routing",
  "master.bom.desc": "You must separate the Paste BOM from the Finished Product BOM. Why? To accurately track the cost of each stage and know the loss in grinding before reaching packing.",

  // Planning
  "planning.title": "Planning",
  "planning.mps.title": "Master Production Schedule (MPS)",
  "planning.mps.subtitle": "Long-term forecasting and scheduling (Make to Stock)",
  "planning.mps.desc": "MPS is used for high-demand products (e.g., White Paint). Instead of waiting for sales orders, production is scheduled based on forecasts to maintain safety stock.",
  "planning.mto.title": "MTO (Make to Order)",
  "planning.mto.desc": "Used for custom products or special colors. Production starts only upon Sales Order confirmation. The system links SO directly to MO.",
  "planning.routing.title": "Routing (Work Centers)",
  "planning.routing.desc": "Defining the product path through Work Centers. In Odoo 18, this is defined within the BOM under the Operations tab.",

  // Paste Phase
  "paste.title": "The Paste Phase",
  "paste.intro": "This is the most intensive and expensive stage in the factory. Here, powder (pigments) and liquid (resin) are converted into a high-viscosity concentrated paste. The goal here is not the finished product, but an Intermediate Product to be used later.",
  "paste.note.title": "Important Note",
  "paste.note.desc": "We selected this stage as an illustrative example due to its significance in the manufacturing cycle. Details may be modified or restructured after deeper operational visits and joint discussions with the factory.",
  "paste.step1.title": "Create Manufacturing Order (MO)",
  "paste.step1.desc": "The planning manager creates an MO to produce '1000 kg of White Paste'.",
  "paste.step2.title": "Shop Floor Execution",
  "paste.step2.desc": "The technician opens the tablet in front of the 'Mixer'. Only their specific WO appears.",
  "paste.step3.title": "Completion & Lot Production",
  "paste.step3.desc": "When grinding is done, the technician clicks 'Mark as Done'. The system requests creating a new Lot Number for the produced paste.",
  "paste.warning.title": "Why do companies fail here?",
  "paste.warning.desc": "Many factories ignore creating an MO for paste, treating it as an 'internal process'. Result: 1. They don't know the waste amount in grinding. 2. They can't trace which pigment batch caused a problem in the finished product. 3. Finished product cost becomes 'estimated', not real.",

  // Final Phase
  "final.title": "The Final Paint",
  "final.intro": "Now we have 'Paste' in tanks. A customer order for 500 gallons of paint arrived. We will create a new MO, but this time the BOM will be different. We won't pull pigments, but we will pull the 'Paste' we produced earlier.",
  "final.process.title": "Final Stage Processes",
  "final.process.step1": "Let Down",
  "final.process.step2": "Tinting",
  "final.process.step3": "Packing",
  "final.qc.title": "Quality Control",
  "final.qc.desc": "In Odoo 18, Quality is not a separate department, it is part of the Workflow.",

  // Traceability
  "trace.title": "Traceability",
  "trace.intro": "In the paint industry, Traceability is not a luxury but a legal and operational necessity. You must be able to answer: 'Which solvent batch was used in this defective gallon?' in seconds.",
  "trace.step1": "Raw Material Receipt",
  "trace.step2": "Consumed in MO",
  "trace.step3": "Final Production",
  "trace.report.title": "Traceability Report (Upstream/Downstream)",
  "trace.report.desc": "Odoo 18 provides an interactive tree report. You can start from the finished product lot and go backwards (Upstream) to see all components, or vice versa (Downstream) to see where a specific raw material went.",
  "trace.recall.title": "Product Recall Scenario",

  // Costing
  "costing.title": "Cost Analysis",
  "costing.equation.title": "Cost Equation in Odoo 18",
  "costing.material": "Material Cost (BOM Cost)",
  "costing.material.desc": "Calculated based on Inventory Valuation (AVCO / FIFO). Pulls the actual cost of the used Paste Lot.",
  "costing.operations": "Operations Cost",
  "costing.operations.desc": "(Actual Time recorded in WO) × (Work Center Hourly Cost). Includes: Electricity, Labor, Depreciation.",
  "costing.overhead": "Overheads",
  "costing.overhead.desc": "Can be added as a percentage or fixed value in Analytic Accounting.",
  "costing.variance": "Variance Analysis Report",
  "costing.target": "Target Cost (Standard)",
  "costing.real": "Real Cost (Actual)",
  "costing.reason": "Reason:",
  "costing.reason.desc": "Grinding took 45 extra minutes due to a sudden breakdown, increasing Work Center cost. Odoo automatically records this difference in Variance Accounts.",
  "costing.dist.title": "Cost Breakdown",
  "costing.dist.desc": "Clear view of Materials vs Operations ratio for each product.",
  "costing.margin.title": "Actual Margin",
  "costing.margin.desc": "Comparing Sales Price vs Actual Cost of the sold batch.",
  "costing.val.title": "Inventory Valuation",
  "costing.val.desc": "Real-time inventory value update based on production inputs.",

  // Quality & Lab
  "nav.quality": "Quality & Lab",
  "quality.title": "Quality Control & Laboratory",
  "quality.intro": "Quality in paint manufacturing is not just a final paper signed for shipment. It is a continuous process and an instant decision that can stop the entire factory. The Lab here has the 'Supreme Authority', and Odoo 18 is the tool executing its decisions.",

  "quality.lifecycle.title": "Quality Lifecycle",
  "quality.lifecycle.iqc": "Incoming QC (IQC)",
  "quality.lifecycle.iqc.desc": "Before solvent enters the tank, Lab must analyze a sample (Purity, Water Content).",
  "quality.lifecycle.ipqc": "In-Process QC (IPQC)",
  "quality.lifecycle.ipqc.desc": "Mixer keeps running, but Lab takes a 'Grind' sample to decide whether to proceed.",
  "quality.lifecycle.fqc": "Final QC (FQC)",
  "quality.lifecycle.fqc.desc": "Gallon packed? Must check Viscosity and Color before moving to stock.",

  "quality.lab_authority.title": "Lab Authority in Odoo 18",
  "quality.lab_authority.prod_flow": "Production Flow",
  "quality.lab_authority.lab_gate": "Lab Gate",
  "quality.lab_authority.decision_pass": "Pass",
  "quality.lab_authority.decision_fail": "Fail",
  "quality.lab_authority.decision_rework": "Rework",

  "quality.wo_flow.title": "Quality inside Work Order (WO)",
  "quality.wo_flow.step1": "Operator Requests Check",
  "quality.wo_flow.step2": "Lab Records Result",
  "quality.wo_flow.step3": "System Decides Path",

  "quality.metrics.title": "Lab Metrics",
  "quality.metrics.viscosity": "Viscosity",
  "quality.metrics.grind": "Grind",
  "quality.metrics.density": "Density",

  "quality.examples.title": "Real Cases",
  "quality.examples.case1.title": "Grinding Fail",
  "quality.examples.case1.desc": "Sample was 40 microns (Target < 25). Lab rejected, Decision: 'Run Mill for 1 more hour'.",
  "quality.examples.case2.title": "Viscosity Adjustment",
  "quality.examples.case2.desc": "Product too thin. Lab requested adding 'Thickener' and BOM was adjusted.",

  // ========== NEW ENRICHED CONTENT ==========

  // Master Data - Enhanced (BOM Types)
  "master.bom_types.title": "4. BOM Types",
  "master.bom_types.desc": "In Odoo 18, there are three main types of BOMs:",
  "master.bom_types.manufacture": "Manufacture this product",
  "master.bom_types.manufacture.desc": "Default option for internal manufacturing",
  "master.bom_types.kit": "Kit",
  "master.bom_types.kit.desc": "Bundle of components sold as one unit without manufacturing",
  "master.bom_types.subcontracting": "Subcontracting",
  "master.bom_types.subcontracting.desc": "When an external vendor manufactures on your behalf",

  // Master Data - Work Centers
  "master.wc.title": "5. Work Centers",
  "master.wc.desc": "A Work Center is a physical or logical location (machine, assembly line, team) where specific production tasks are performed.",
  "master.wc.cost": "Hourly Cost",
  "master.wc.cost.desc": "Includes electricity, labor, depreciation",
  "master.wc.capacity": "Capacity & Efficiency",
  "master.wc.capacity.desc": "Defines concurrent operations and productivity ratio",
  "master.wc.setup": "Setup & Cleanup Time",
  "master.wc.setup.desc": "Setup Time calculated at start, Cleanup at end of each operation",
  "master.wc.alternative": "Alternative Centers",
  "master.wc.alternative.desc": "Enable backup center when main is busy",

  // Master Data - Multi-level BOM
  "master.multilevel.title": "6. Multi-level BOMs",
  "master.multilevel.desc": "In paint manufacturing, Paste has its own BOM, and Final Paint consumes Paste as a component. This is called Multi-level BOM.",
  "master.multilevel.level1": "Level 1: Paste BOM",
  "master.multilevel.level1.desc": "Pigment + Resin + Solvent → Paste",
  "master.multilevel.level2": "Level 2: Paint BOM",
  "master.multilevel.level2.desc": "Paste + Additives + Thinner → Final Paint",

  // Planning - MPS Enhanced
  "planning.mps.dynamic": "Dynamic Periodicity",
  "planning.mps.dynamic.desc": "In Odoo 18, you can easily adjust the time period: Daily, Weekly, Monthly, or Yearly. This makes planning more flexible and accurate.",
  "planning.mps.replenish.title": "Replenishment Options",
  "planning.mps.replenish.auto": "Automatic - triggers when needed",
  "planning.mps.replenish.manual": "Manual - requires user action",
  "planning.mps.replenish.monitor": "Monitor only - no order generation",
  "planning.mps.path": "Manufacturing > Planning > Master Production Schedule",
  "planning.mps.tip": "Tip: MPS is a manual planning tool. Don't use it with automatic Reordering Rules simultaneously to avoid conflicts.",

  // Planning - MTO Enhanced
  "planning.mto.hybrid": "MTO/MTS Hybrid Approach",
  "planning.mto.hybrid.desc": "New in Odoo 18: If stock is available, it will be used. If insufficient, MTO route triggers for the missing quantity only.",
  "planning.mto.config": "Setup: Enable Multi-Step Routes in Inventory > Settings",
  "planning.mto.link": "Project Linking: MO can be linked to a specific project in Odoo 18",

  // Planning - Work Order Dependencies
  "planning.wo_deps.title": "Work Order Dependencies",
  "planning.wo_deps.desc": "In Odoo 18, you can define operation sequence so that an operation doesn't start before its predecessor completes.",
  "planning.wo_deps.example": "Example: Grinding → Inspection → Mixing → Packing",
  "planning.wo_deps.config": "Setup in BOM > Operations > Blocked By",

  // Shop Floor App - Detailed
  "shopfloor.title": "Shop Floor App",
  "shopfloor.desc": "Visual and interactive interface for processing manufacturing and work orders, designed for use on the factory floor.",
  "shopfloor.views.title": "Three Main Views",
  "shopfloor.views.all": "All Page - View all Manufacturing Orders",
  "shopfloor.views.workcenter": "Work Center Pages - Orders per Work Center",
  "shopfloor.views.my": "My Page - My personal orders only",
  "shopfloor.operator.title": "Operator Panel",
  "shopfloor.operator.desc": "Sign-in, display active operators, and track time per task",
  "shopfloor.actions.title": "Available Actions",
  "shopfloor.actions.start": "Start - Begin operation",
  "shopfloor.actions.pause": "Pause - Temporary stop",
  "shopfloor.actions.complete": "Mark as Done - Complete",
  "shopfloor.timer": "Automatic Time Tracker",
  "shopfloor.timer.desc": "Calculates direct labor cost + machine depreciation automatically",

  // Quality - Control Points Types
  "quality.cp.title": "Control Point Types",
  "quality.cp.instructions": "Instructions - Step-by-step guidance for operator",
  "quality.cp.passfail": "Pass/Fail - Simple check: pass or fail",
  "quality.cp.measure": "Measure - Record value with acceptable range (Min/Max)",
  "quality.cp.picture": "Color Matching - Visual comparison against approved color catalog",
  "quality.cp.config.title": "Control Point Setup",
  "quality.cp.config.product": "Specify Product or Category",
  "quality.cp.config.operation": "Operation Type (Manufacturing, Receipt, Delivery)",
  "quality.cp.config.frequency": "Frequency: Every time / Periodic / Random / On demand",
  "quality.cp.config.team": "Team and Responsible Person",
  "quality.worksheets.title": "Quality Worksheets",
  "quality.worksheets.desc": "Customizable templates including: Multiple choice, Text fields, Digital signatures, File uploads.",
  "quality.path": "Quality > Quality Control > Control Points",

  // Costing - Methods Comparison
  "costing.methods.title": "Inventory Valuation Methods",
  "costing.methods.fifo": "FIFO (First-In, First-Out)",
  "costing.methods.fifo.desc": "Suitable for perishable materials. Cost calculated from oldest batch in stock.",
  "costing.methods.avco": "AVCO (Average Cost)",
  "costing.methods.avco.desc": "Auto-updated with each purchase. Smooths price fluctuations.",
  "costing.methods.standard": "Standard Cost",
  "costing.methods.standard.desc": "Fixed cost defined manually by user. Useful for variance analysis.",
  "costing.mfg.title": "Manufacturing Costs in Odoo 18",
  "costing.mfg.components": "Component Cost - from BOM",
  "costing.mfg.operations": "Operations Cost - from Work Centers",
  "costing.mfg.labor": "Labor Cost - from Timesheets",
  "costing.expense_account": "Expense Account",
  "costing.expense_account.desc": "Records journal entries for labor and operational costs per work center",
  "costing.analysis.title": "Planned vs Actual Analysis",
  "costing.analysis.desc": "Odoo 18 provides detailed reports comparing standard vs actual costs",

  // Traceability - Enhanced
  "trace.lot_vs_serial.title": "Lot Number vs Serial Number",
  "trace.lot_vs_serial.lot": "Lot Number",
  "trace.lot_vs_serial.lot.desc": "To track identical product groups. Suitable for liquids and bulk materials.",
  "trace.lot_vs_serial.serial": "Serial Number",
  "trace.lot_vs_serial.serial.desc": "Unique identifier for each individual unit. Suitable for equipment and valuable items.",
  "trace.valuation_by_lot.title": "Valuation by Lot (New in Odoo 18)",
  "trace.valuation_by_lot.desc": "Track and assign individual valuation per Lot/Serial, useful when purchase prices vary.",
  "trace.intercompany.title": "Intercompany Traceability",
  "trace.intercompany.desc": "Odoo 18 supports continuous traceability in multi-company environments.",
  "trace.barcode.title": "Barcode Scanning",
  "trace.barcode.desc": "Scan barcodes at receipt, consumption, and shipping to ensure data accuracy.",
  "trace.path": "Inventory > Lots/Serial Numbers > Traceability",

  // MO vs WO Comparison
  "mo_vs_wo.title": "MO vs WO Difference",
  "mo_vs_wo.mo.title": "Manufacturing Order (MO)",
  "mo_vs_wo.mo.desc": "Financial and administrative container: defines product, quantity, BOM, dates",
  "mo_vs_wo.wo.title": "Work Order (WO)",
  "mo_vs_wo.wo.desc": "Execution tool: defines operation, work center, expected time",
  "mo_vs_wo.relation": "Relationship: One MO can contain multiple WOs based on Routing",

  // ========== PROJECT CONTEXT ==========
  "nav.projectContext": "Study Context",
  "context.title": "Study Context & Industrial Partnership",
  "context.subtitle": "Documentation of work methodology and collaboration between the executing party and the partner factory",

  "context.partners.title": "Partnership",
  "context.partners.executor": "Executing Party",
  "context.partners.executor_desc": "ERP & Manufacturing Systems Designer. Responsible for: Industrial analysis, manufacturing cycle study, Odoo 18 modeling, and process optimization proposals.",
  "context.partners.factory": "Partner Factory",
  "context.partners.factory_desc": "Paint & Coatings Manufacturer. Provided real production environment and participated in field study and validation.",

  "context.outcome.title": "Study Importance",
  "context.outcome.desc": "Once the final manufacturing cycle path is agreed upon, this study will provide the essential data required to begin actual implementation. This includes: Bills of Materials (BOMs), Work Centers, Routing, and Quality Control Points.",

  "context.nature.title": "Study Nature",
  "context.nature.point1": "This study was conducted after actual on-site factory visits",
  "context.nature.point2": "Based on real and tangible manufacturing operations",
  "context.nature.point3": "Focused exclusively on the manufacturing cycle only",
  "context.nature.point4": "Other departments were intentionally excluded as they do not represent a point of disagreement or risk",

  "context.scope.title": "Scope & Boundaries",
  "context.scope.point1": "The manufacturing workflow presented is NOT final",
  "context.scope.point2": "It represents a proposed and optimized vision subject to modification",
  "context.scope.point3": "The workflow may be adjusted after deeper operational visits and joint discussions",

  "context.disclaimer.title": "Disclaimer",
  "context.disclaimer.text": "All numbers, values, and scenarios mentioned in this guide are for illustrative and educational purposes only. They do not necessarily represent actual data or specific industry standards."
};
