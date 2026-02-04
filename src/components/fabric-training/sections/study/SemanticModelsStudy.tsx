export function SemanticModelsStudy() {
  return (
    <div className="section-content">
      <div className="card">
        <h3>🎯 Goals for this section</h3>
        <ul className="card-list">
          <li>Understand what a Semantic Model is and why it matters</li>
          <li>Create a semantic model from your Warehouse tables</li>
          <li>Define relationships between fact and dimension tables</li>
          <li>Write basic DAX measures for reporting</li>
          <li>Connect Power BI to your semantic model</li>
        </ul>
      </div>

      <div className="card">
        <h3>What is a Semantic Model?</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          A Semantic Model is the "business layer" that sits between your data warehouse and Power BI reports.
          It defines how tables relate to each other and provides reusable calculations.
        </p>
        <ul className="card-list">
          <li><strong>Relationships:</strong> Define how fact tables connect to dimension tables</li>
          <li><strong>Measures:</strong> Reusable DAX calculations (SUM, COUNT, averages, etc.)</li>
          <li><strong>Hierarchies:</strong> Drill-down paths (Year → Quarter → Month → Day)</li>
          <li><strong>Row-Level Security:</strong> Control who sees which rows of data</li>
        </ul>
      </div>

      <div className="card">
        <h3>Star Schema: The Foundation</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Organize your tables in a star schema pattern for optimal Power BI performance:
        </p>
        <div className="code-block">
          <pre>{`                    ┌─────────────┐
                    │ dim_date    │
                    └──────┬──────┘
                           │
┌─────────────┐     ┌──────┴──────┐     ┌─────────────┐
│ dim_product │─────│ fact_sales  │─────│ dim_customer│
└─────────────┘     └──────┬──────┘     └─────────────┘
                           │
                    ┌──────┴──────┐
                    │ dim_store   │
                    └─────────────┘

Star Schema Rules:
• Fact table in the center (contains measures)
• Dimension tables around it (contain attributes)
• Relationships: Dimension → Fact (one-to-many)`}</pre>
        </div>
      </div>

      <div className="card">
        <h3>Creating a Semantic Model</h3>
        <ol className="card-list">
          <li>Open your Warehouse in Fabric</li>
          <li>Click <strong>Reporting</strong> → <strong>New semantic model</strong></li>
          <li>Select the tables you need (fact + dimension tables)</li>
          <li>Name it: <code>sm_project_name</code></li>
          <li>Click <strong>Create</strong></li>
          <li>Define relationships in the model view</li>
        </ol>
      </div>

      <div className="card">
        <h3>Defining Relationships</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Connect your tables properly — this is where most modeling mistakes happen:
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Property</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Setting</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Why</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Cardinality</td>
              <td style={{ padding: '8px' }}>One-to-Many</td>
              <td style={{ padding: '8px' }}>Dim (one) → Fact (many)</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>Filter Direction</td>
              <td style={{ padding: '8px' }}>Single</td>
              <td style={{ padding: '8px' }}>Dim filters Fact (not reverse)</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Active</td>
              <td style={{ padding: '8px' }}>Yes (one per path)</td>
              <td style={{ padding: '8px' }}>Only one active relationship</td>
            </tr>
          </tbody>
        </table>
        <div className="code-block" style={{ marginTop: '12px' }}>
          <pre>{`Example Relationships:
dim_customer[customer_id] → fact_sales[customer_id]  (1:*)
dim_product[product_id]   → fact_sales[product_id]   (1:*)
dim_date[date_key]        → fact_sales[sale_date]    (1:*)`}</pre>
        </div>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot good" /> Best Practice
        </div>
        <p>
          Always verify your dimension tables have unique keys! If <code>dim_customer</code> 
          has duplicate <code>customer_id</code> values, your relationships will break and 
          measures will double-count.
        </p>
      </div>

      <div className="card">
        <h3>Understanding Grain</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Grain = what one row in your fact table represents. Get this wrong, and all your measures are wrong.
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Fact Table</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>Grain</th>
              <th style={{ textAlign: 'left', padding: '8px', color: '#6ea8ff' }}>One Row =</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>fact_sales</td>
              <td style={{ padding: '8px' }}>Transaction</td>
              <td style={{ padding: '8px' }}>One line item sold</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <td style={{ padding: '8px' }}>fact_inventory</td>
              <td style={{ padding: '8px' }}>Daily snapshot</td>
              <td style={{ padding: '8px' }}>Product stock on one day</td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>fact_orders</td>
              <td style={{ padding: '8px' }}>Order header</td>
              <td style={{ padding: '8px' }}>One customer order</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Writing DAX Measures</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Measures calculate values dynamically based on filter context:
        </p>
        <div className="code-block">
          <pre>{`// Basic aggregations
Total Sales = SUM(fact_sales[total_amount])
Order Count = COUNTROWS(fact_sales)
Avg Order Value = DIVIDE([Total Sales], [Order Count])

// Time intelligence (requires date table)
Sales YTD = TOTALYTD([Total Sales], dim_date[date])
Sales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(dim_date[date]))
Sales Growth = DIVIDE([Total Sales] - [Sales LY], [Sales LY])

// Filtered measures
Online Sales = CALCULATE([Total Sales], dim_channel[channel] = "Online")
High Value Orders = CALCULATE([Order Count], fact_sales[total_amount] > 1000)`}</pre>
        </div>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot warn" /> AI Pitfall
        </div>
        <p>
          AI will propose "clever" DAX that hides modeling problems. If your measure needs 
          complex FILTER or REMOVEFILTERS to work correctly, that's a sign your model is 
          wrong. Fix the model first, then write simple measures.
        </p>
      </div>

      <div className="card">
        <h3>Row-Level Security (RLS)</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          Control which rows users can see based on their identity:
        </p>
        <div className="code-block">
          <pre>{`// Create a role in Power BI Desktop
Role: Regional Manager
Table: dim_region

// DAX filter expression
[region_manager_email] = USERPRINCIPALNAME()

// How it works:
1. User opens report
2. Power BI checks their email
3. Only rows where region_manager_email matches are shown
4. All related fact data is filtered automatically`}</pre>
        </div>
      </div>

      <div className="card">
        <h3>Connecting Power BI</h3>
        <ol className="card-list">
          <li>Open <strong>Power BI Desktop</strong></li>
          <li>Click <strong>Get Data</strong> → <strong>Power BI semantic models</strong></li>
          <li>Select your semantic model from the workspace</li>
          <li>Build visuals using the pre-defined measures and relationships</li>
          <li>Publish report back to the workspace</li>
        </ol>
      </div>

      <div className="callout">
        <div className="callout-label">
          <span className="callout-dot bad" /> Common Mistake
        </div>
        <p>
          Don't create measures in Power BI Desktop that should live in the semantic model. 
          Keep measures centralized in the semantic model so all reports use the same 
          definitions. "Total Sales" should mean the same thing everywhere!
        </p>
      </div>

      <div className="card">
        <h3>Troubleshooting: Numbers Don't Match</h3>
        <p className="muted" style={{ marginBottom: '12px' }}>
          When your Power BI totals don't match your expectations, check these in order:
        </p>
        <ol className="card-list">
          <li><strong>Grain:</strong> Does one row = what you think it does?</li>
          <li><strong>Duplicates:</strong> Are dimension keys unique?</li>
          <li><strong>Relationships:</strong> Are they defined correctly?</li>
          <li><strong>Filters:</strong> Are there hidden filters in your visual?</li>
          <li><strong>Blank rows:</strong> Are NULLs creating a "blank" dimension?</li>
        </ol>
        <div className="code-block" style={{ marginTop: '12px' }}>
          <pre>{`-- Verify grain in SQL
SELECT COUNT(*), COUNT(DISTINCT sale_id) FROM fact_sales
-- These should be equal!

-- Check for orphan records
SELECT COUNT(*) FROM fact_sales f
LEFT JOIN dim_customer c ON f.customer_id = c.customer_id
WHERE c.customer_id IS NULL
-- Should be 0!`}</pre>
        </div>
      </div>
    </div>
  );
}
