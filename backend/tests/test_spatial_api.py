import pytest
from fastapi.testclient import TestClient
from backend.main import app, init_db
from backend.database import fetch_chunks_for_tenant

client = TestClient(app)

def setup_module(module):
    init_db()

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "connected"

def test_tenant_query_retrieval():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "leadspipe_core",
        "query": "Pre-Announcement EPC tender forecasting Deltek Dodge Apollo"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "leadspipe_core"
    assert "synthesized_answer" in data
    assert len(data["citations"]) > 0
    assert 0.0 <= data["semantic_score"] <= 1.0

def test_tenant_isolation():
    # Query for leadspipe_core
    resp_leadspipe = client.post("/v1/retrieve", json={
        "tenant_id": "leadspipe_core",
        "query": "LeadsPipe Platform Architecture"
    })
    assert resp_leadspipe.status_code == 200
    data_leadspipe = resp_leadspipe.json()
    for cite in data_leadspipe["citations"]:
        # Verify citations pertain to leadspipe_core chunks, not tender_kernel pgvector
        assert "Deterministic pgvector & RAM Caching Engine" not in cite["content"]

    # Query for tender_kernel
    resp_kernel = client.post("/v1/retrieve", json={
        "tenant_id": "tender_kernel",
        "query": "pgvector RAM caching engine"
    })
    assert resp_kernel.status_code == 200
    data_kernel = resp_kernel.json()
    assert data_kernel["resolved_tenant"] == "tender_kernel"
    assert len(data_kernel["citations"]) > 0

def test_pydantic_validation_error():
    # Missing query should fail validation (HTTP 422)
    response = client.post("/v1/retrieve", json={
        "tenant_id": "leadspipe_core"
    })
    assert response.status_code == 422

def test_tenant_auto_fallback():
    # If tenant_id is omitted or empty, defaults to leadspipe_core
    response = client.post("/v1/retrieve", json={
        "query": "SOC 2 GDPR isolation"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "leadspipe_core"

def test_vague_query_rewrite_retry_and_tenant_isolation():
    # Send a vague/indirect query that initial scoring (<0.25) will fail, triggering rewrite retry
    response = client.post("/v1/retrieve", json={
        "tenant_id": "leadspipe_core",
        "query": "vague_indirect_test_query_xyz"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "leadspipe_core"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"] is not None
    assert len(data["citations"]) > 0
    
    # Verify strict tenant_id isolation (no cross-tenant leakage)
    for cite in data["citations"]:
        assert "tender_kernel" not in cite["content"].lower()
        assert "epc_bids" not in cite["content"].lower()

def test_vague_query_rewrite_retry_epc_bids():
    # Send vague query for epc_bids to verify query rewrite retry and recovery with tenant isolation
    response = client.post("/v1/retrieve", json={
        "tenant_id": "epc_bids",
        "query": "completely_obscure_query_999"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "epc_bids"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"] is not None
    assert len(data["citations"]) > 0
    for cite in data["citations"]:
        assert "LeadsPipe Platform Architecture" not in cite["content"]
        assert "Deterministic pgvector" not in cite["content"]
