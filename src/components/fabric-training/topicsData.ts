export interface Topic {
  title: string;
  subtitle: string;
  footerTip: string;
  footerNext?: {
    label: string;
    hash: string;
  };
}

export const topicsData: Record<string, Topic> = {
  "welcome": {
    title: "Welcome to Fabric Training",
    subtitle: "Learn to build End-to-End data projects: from source data to daily-updating Power BI reports.",
    footerTip: "This guide assumes zero Fabric experience. Follow the topics in order for best results.",
    footerNext: { label: "Workspace Setup", hash: "workspace-setup" },
  },
  "workspace-setup": {
    title: "Step 1: Workspace Setup",
    subtitle: "Create your Fabric workspace — the container for all your data assets.",
    footerTip: "A well-organized workspace saves hours of debugging later. Name things consistently from day one.",
    footerNext: { label: "Create Lakehouse", hash: "fabric-lakehouse" },
  },
  "fabric-lakehouse": {
    title: "Step 2: Create Lakehouse",
    subtitle: "Your flexible storage layer — Delta tables for exploration and transformation.",
    footerTip: "Lakehouse = flexibility. Use Bronze/Silver/Gold layers to separate raw, cleaned, and curated data.",
    footerNext: { label: "Create Warehouse", hash: "fabric-warehouse" },
  },
  "fabric-warehouse": {
    title: "Step 3: Create Warehouse",
    subtitle: "Your structured serving layer — strict schemas for reliable reporting.",
    footerTip: "Warehouse = reliability. Schema errors are guardrails that protect your downstream reports.",
    footerNext: { label: "Data Ingestion", hash: "extraction" },
  },
  "extraction": {
    title: "Step 4: Data Ingestion (Copy Job + Dataflow Gen2)",
    subtitle: "Get source data into your Lakehouse — pick the right tool for the job.",
    footerTip: "Copy Job for simple bulk loads. Dataflow Gen2 for transformations. Don't over-engineer.",
    footerNext: { label: "PySpark: Read Data", hash: "pyspark-read" },
  },
  "pyspark-read": {
    title: "Step 5: PySpark — Read Data into DataFrames",
    subtitle: "SQL devs: a DataFrame is like a SELECT result you build step-by-step.",
    footerTip: "Always run schema + show + count before you trust any downstream logic.",
    footerNext: { label: "PySpark: Select & Filter", hash: "pyspark-distinct" },
  },
  "pyspark-distinct": {
    title: "Step 6: PySpark — Select, Filter & Distinct",
    subtitle: "Transform your data: column selection, filtering, and deduplication.",
    footerTip: "Distinct is a tool, not a fix. If you're using it after joins, ask why duplicates exist.",
    footerNext: { label: "PySpark: Joins", hash: "pyspark-join" },
  },
  "pyspark-join": {
    title: "Step 7: PySpark — Joins Safely",
    subtitle: 'Joins are where "it runs" becomes "it\'s wrong." Use aliases + explicit selects.',
    footerTip: "If your join changes row count unexpectedly, you have a cardinality problem. Investigate!",
    footerNext: { label: "PySpark: Write Results", hash: "pyspark-write" },
  },
  "pyspark-write": {
    title: "Step 8: PySpark — Write to Lakehouse & Warehouse",
    subtitle: "Save your transformed data — understand overwrite vs append and schema implications.",
    footerTip: "Writing is irreversible in practice. Always read-back and validate after write.",
    footerNext: { label: "Semantic Models", hash: "semantic-models" },
  },
  "semantic-models": {
    title: "Step 9: Semantic Models & Power BI",
    subtitle: "Connect your Warehouse to Power BI — relationships, measures, and reporting.",
    footerTip: "Fix the data model first. DAX measures should explain the model — not compensate for it.",
    footerNext: { label: "Back to Welcome", hash: "welcome" },
  },
};

export const topicsList = [
  { key: "welcome", title: "Welcome & Project Overview", badge: "Start Here", searchKeywords: "welcome introduction overview getting started fabric tutorial" },
  { key: "workspace-setup", title: "1. Workspace Setup", badge: "Setup", searchKeywords: "workspace setup capacity permissions create" },
  { key: "fabric-lakehouse", title: "2. Create Lakehouse", badge: "Storage", searchKeywords: "lakehouse bronze silver gold delta tables create" },
  { key: "fabric-warehouse", title: "3. Create Warehouse", badge: "Storage", searchKeywords: "warehouse schema strict sql create" },
  { key: "extraction", title: "4. Data Ingestion", badge: "ETL", searchKeywords: "copy job dataflow gen2 extraction ingestion source" },
  { key: "pyspark-read", title: "5. PySpark: Read Data", badge: "Transform", searchKeywords: "pyspark read load table dataframe notebook" },
  { key: "pyspark-distinct", title: "6. PySpark: Select & Filter", badge: "Transform", searchKeywords: "pyspark select distinct filter columns where" },
  { key: "pyspark-join", title: "7. PySpark: Joins", badge: "Transform", searchKeywords: "pyspark join alias ambiguous schema columns" },
  { key: "pyspark-write", title: "8. PySpark: Write Data", badge: "Transform", searchKeywords: "pyspark write saveastable warehouse synapsesql" },
  { key: "semantic-models", title: "9. Semantic Models", badge: "Reporting", searchKeywords: "semantic models power bi rls grain dax measures" },
];
