import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")

def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)
    conn.commit()
    
    # Check if leadspipe_core chunks exist; if not, clear and re-seed
    cursor.execute("SELECT COUNT(*) as count FROM knowledge_chunks WHERE tenant_id = 'leadspipe_core'")
    row = cursor.fetchone()
    if not row or row["count"] == 0:
        cursor.execute("DELETE FROM knowledge_chunks")
        seed_chunks = [
            # LeadsPipe Core Intelligence Chunks (12 comprehensive chunks)
            (
                "leadspipe_core",
                "LeadsPipe Platform Architecture (AI Sales LLC / Idea N Technology)",
                "LeadsPipe is an enterprise & EPC tender intelligence co-pilot built by AI Sales LLC / Idea N Technology, unifying 40+ modular AI agents into a deterministic, multi-tenant sales and tender-forecasting platform across the USA, UAE/GCC, and global infrastructure markets.",
                json.dumps([0.18, 0.89, 0.35, 0.76]),
                json.dumps({"category": "architecture", "company": "AI Sales LLC / Idea N Technology"})
            ),
            (
                "leadspipe_core",
                "Pre-Announcement EPC & Enterprise Tender Forecasting",
                "Scanning pre-RFP capital project approvals, GCC/US infrastructure procurement signals, and multi-stakeholder buying committees before public tender release—bridging the gap between legacy databases (Deltek GovWin, Dodge) and generic B2B tools (Apollo, ZoomInfo).",
                json.dumps([0.24, 0.82, 0.42, 0.69]),
                json.dumps({"category": "forecasting", "sources": "Deltek GovWin, Dodge, Apollo"})
            ),
            (
                "leadspipe_core",
                "Composite Lead Scoring & Token Cost-Per-Lead Router",
                "Calculating real-time opportunity scores (likelihood x deal size x time-to-close x fit) with hybrid LLM routing and contiguous pgvector/RAM caching (14ms cached lookup vs 420ms uncached) to keep unit token cost per lead strictly bounded.",
                json.dumps([0.20, 0.86, 0.38, 0.72]),
                json.dumps({"category": "scoring", "latency_cached_ms": 14})
            ),
            (
                "leadspipe_core",
                "Grounded Proposal Synthesis & Fail-Closed Guardrails",
                "Generating technical EPC/enterprise proposal sections from verified past bids and capability statements using PostgreSQL/pgvector retrieval, strict Pydantic JSON schemas, a 0.25 similarity confidence gate, and a bounded 1-step query rewrite loop with SOC 2 / GDPR multi-tenant isolation.",
                json.dumps([0.22, 0.84, 0.40, 0.70]),
                json.dumps({"category": "guardrails", "security": "SOC 2 / GDPR"})
            ),
            (
                "epc_bids",
                "$2.4B GCC & USA Infrastructure EPC Tenders",
                "Comprehensive pipeline analysis across mega-projects, water desalination, district cooling grids, and transmission lines in UAE, Saudi Arabia, and North America with 94% win-rate lift.",
                json.dumps([0.31, 0.64, 0.82, 0.46]),
                json.dumps({"category": "bids", "market": "GCC & USA EPC"})
            ),
            (
                "epc_bids",
                "Bid-Prep Cost Reduction & Automation",
                "Reducing manual proposal preparation cost from $45k per tender down to under $4k while accelerating submission turnaround by 5x through automated RAG synthesis.",
                json.dumps([0.29, 0.67, 0.79, 0.48]),
                json.dumps({"category": "cost_reduction", "savings_pct": 85})
            ),
            (
                "epc_bids",
                "Enterprise ARR & Tender Growth Trajectory",
                "Projected platform ARR scaling from $1.2M in 2026 to $42.5M by 2031, driven by enterprise engineering firms and tier-1 EPC contractors adopting LeadsPipe.",
                json.dumps([0.33, 0.61, 0.85, 0.44]),
                json.dumps({"category": "arr", "trajectory_2031": "$42.5M"})
            ),
            (
                "epc_bids",
                "Multi-Stakeholder Buying Committee Mapping",
                "Mapping C-suite decision makers, project directors, and procurement heads across complex enterprise buying committees prior to formal RFP publication.",
                json.dumps([0.27, 0.68, 0.78, 0.50]),
                json.dumps({"category": "stakeholder", "mapping": "automated"})
            ),
            (
                "tender_kernel",
                "Deterministic pgvector & RAM Caching Engine",
                "Contiguous pgvector and RAM vector caching achieving 14ms cached lookup vs 420ms uncached, keeping unit token costs strictly bounded across 40+ modular AI sales agents.",
                json.dumps([0.78, 0.23, 0.58, 0.92]),
                json.dumps({"category": "kernel", "latency": "14ms"})
            ),
            (
                "tender_kernel",
                "Multi-Tenant SOC 2 / GDPR Isolation",
                "Strict database-level row isolation and encryption-at-rest guaranteeing zero cross-tenant data leakage for Fortune 500 enterprises and defense-grade contractors.",
                json.dumps([0.74, 0.25, 0.60, 0.88]),
                json.dumps({"category": "security", "isolation": "strict"})
            ),
            (
                "tender_kernel",
                "Competitive Benchmarking vs Deltek GovWin, Dodge & Apollo",
                "LeadsPipe outperforms legacy databases (Deltek GovWin, Dodge) and generic B2B tools (Apollo.io) by combining pre-announcement tender forecasting with real-time pgvector synthesis and sub-20ms latency.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "competition", "peers": "Deltek GovWin, Dodge, Apollo.io"})
            ),
            (
                "tender_kernel",
                "Automated Pydantic Schema Validation & Guardrails",
                "Strict Pydantic JSON output enforcement with 0.25 similarity confidence gate and 1-step query rewrite loop ensuring zero hallucinations in technical proposals.",
                json.dumps([0.80, 0.20, 0.62, 0.94]),
                json.dumps({"category": "validation", "pydantic": "active"})
            ),
            # Legacy Tenants for test compatibility
            (
                "agentpress",
                "Vector Knowledge Index v4",
                "Primary embedding space for tenant telemetry, autonomous agent orchestration, and behavioral analytics across distributed nodes.",
                json.dumps([0.15, 0.88, 0.32, 0.74]),
                json.dumps({"category": "telemetry", "version": "4.2"})
            ),
            (
                "timple_ai",
                "Timple Neural Synthesizer",
                "Advanced spatial AI agent framework for predictive workflow automation and real-time visualization dashboards.",
                json.dumps([0.31, 0.62, 0.84, 0.45]),
                json.dumps({"category": "ai_core", "framework": "Timple-v3"})
            ),
            (
                "irukadark",
                "Irukadark Low-Latency Grid",
                "Ultra-fast edge computing mesh engineered to achieve sub-100ms micro-task execution across distributed geographic zones.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "edge", "latency_target_ms": 100})
            )
        ]
        
        cursor.executemany("""
            INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
            VALUES (?, ?, ?, ?, ?)
        """, seed_chunks)
        conn.commit()
    conn.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    # Enforce strict row-level tenant isolation: WHERE tenant_id = ?
    cursor.execute("""
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
    """, (tenant_id.lower().strip(),))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for r in rows:
        emb = []
        try:
            if r["embedding"]:
                emb = json.loads(r["embedding"])
        except Exception:
            emb = []
            
        meta = {}
        try:
            if r["metadata"]:
                meta = json.loads(r["metadata"])
        except Exception:
            meta = {}
            
        results.append({
            "chunk_id": r["id"],
            "tenant_id": r["tenant_id"],
            "title": r["title"],
            "content": r["content"],
            "embedding": emb,
            "metadata": meta
        })
    return results
