from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from datetime import datetime, date
import math

app = FastAPI(title="SSIT API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Dataset ──────────────────────────────────────────────────────────────────

PROJECTS = [
    {
        "id": "proj-001",
        "name": "Clean Water Initiative",
        "domain": "Health",
        "funds": 120000,
        "beneficiaries": 45000,
        "impact_score": 9.2,
        "status": "Active",
        "date": "2024-01-15",
        "priority": "High",
        "description": "Providing clean drinking water solutions to rural villages through solar-powered filtration systems.",
        "lead": "Amara Singh",
        "tags": ["water", "rural", "sustainability"],
        "milestones": 8,
        "completed_milestones": 6,
        "monthly_growth": 12.5,
    },
    {
        "id": "proj-002",
        "name": "Digital Literacy Program",
        "domain": "Education",
        "funds": 85000,
        "beneficiaries": 32000,
        "impact_score": 8.7,
        "status": "Active",
        "date": "2024-02-20",
        "priority": "High",
        "description": "Empowering underserved communities with digital skills and access to technology.",
        "lead": "Priya Mehta",
        "tags": ["education", "digital", "youth"],
        "milestones": 6,
        "completed_milestones": 4,
        "monthly_growth": 18.2,
    },
    {
        "id": "proj-003",
        "name": "Solar Energy for Schools",
        "domain": "Environment",
        "funds": 200000,
        "beneficiaries": 18000,
        "impact_score": 8.4,
        "status": "Completed",
        "date": "2023-09-10",
        "priority": "Medium",
        "description": "Installing solar panels in 50 government schools to provide uninterrupted electricity for learning.",
        "lead": "Ravi Kumar",
        "tags": ["solar", "schools", "energy"],
        "milestones": 10,
        "completed_milestones": 10,
        "monthly_growth": 0,
    },
    {
        "id": "proj-004",
        "name": "Women Entrepreneurship Hub",
        "domain": "Empowerment",
        "funds": 95000,
        "beneficiaries": 12000,
        "impact_score": 9.5,
        "status": "Active",
        "date": "2024-03-05",
        "priority": "High",
        "description": "Funding and mentoring women-led micro-businesses in semi-urban areas.",
        "lead": "Deepa Joshi",
        "tags": ["women", "business", "mentoring"],
        "milestones": 7,
        "completed_milestones": 3,
        "monthly_growth": 22.0,
    },
    {
        "id": "proj-005",
        "name": "Urban Tree Plantation Drive",
        "domain": "Environment",
        "funds": 45000,
        "beneficiaries": 500000,
        "impact_score": 7.8,
        "status": "Paused",
        "date": "2023-12-01",
        "priority": "Low",
        "description": "Planting 100,000 trees across 12 urban zones to combat air pollution.",
        "lead": "Suresh Nair",
        "tags": ["trees", "urban", "air-quality"],
        "milestones": 5,
        "completed_milestones": 2,
        "monthly_growth": -5.0,
    },
    {
        "id": "proj-006",
        "name": "Mental Health Awareness",
        "domain": "Health",
        "funds": 60000,
        "beneficiaries": 25000,
        "impact_score": 8.1,
        "status": "Active",
        "date": "2024-01-28",
        "priority": "Medium",
        "description": "Deploying mental health helplines, workshops, and community counsellors.",
        "lead": "Dr. Kavitha Rao",
        "tags": ["mental-health", "awareness", "counselling"],
        "milestones": 6,
        "completed_milestones": 3,
        "monthly_growth": 9.8,
    },
    {
        "id": "proj-007",
        "name": "Vocational Training Centers",
        "domain": "Education",
        "funds": 130000,
        "beneficiaries": 8500,
        "impact_score": 8.9,
        "status": "Active",
        "date": "2024-04-01",
        "priority": "High",
        "description": "Building skill-based training centers for youth in tribal regions.",
        "lead": "Arjun Das",
        "tags": ["skills", "tribal", "vocational"],
        "milestones": 9,
        "completed_milestones": 2,
        "monthly_growth": 14.3,
    },
    {
        "id": "proj-008",
        "name": "Flood Relief & Rehabilitation",
        "domain": "Disaster Relief",
        "funds": 350000,
        "beneficiaries": 200000,
        "impact_score": 9.8,
        "status": "Completed",
        "date": "2023-08-20",
        "priority": "High",
        "description": "Emergency relief and long-term rehabilitation for flood-affected communities.",
        "lead": "Nalini Verma",
        "tags": ["flood", "relief", "rehabilitation"],
        "milestones": 12,
        "completed_milestones": 12,
        "monthly_growth": 0,
    },
    {
        "id": "proj-009",
        "name": "Organic Farming Cooperative",
        "domain": "Agriculture",
        "funds": 75000,
        "beneficiaries": 6000,
        "impact_score": 7.6,
        "status": "Active",
        "date": "2024-02-10",
        "priority": "Medium",
        "description": "Transitioning 300 farmers to organic practices with market linkages.",
        "lead": "Gopal Sharma",
        "tags": ["organic", "farming", "cooperative"],
        "milestones": 7,
        "completed_milestones": 3,
        "monthly_growth": 6.5,
    },
    {
        "id": "proj-010",
        "name": "Child Nutrition Program",
        "domain": "Health",
        "funds": 90000,
        "beneficiaries": 55000,
        "impact_score": 9.1,
        "status": "Active",
        "date": "2024-03-15",
        "priority": "High",
        "description": "Providing nutritious meals and health monitoring to malnourished children.",
        "lead": "Fatima Sheikh",
        "tags": ["nutrition", "children", "health"],
        "milestones": 8,
        "completed_milestones": 5,
        "monthly_growth": 16.7,
    },
]

IMPACT_TIMELINE = [
    {"month": "Jan 2024", "impact": 42, "beneficiaries": 12000, "funds": 85000},
    {"month": "Feb 2024", "impact": 55, "beneficiaries": 28000, "funds": 140000},
    {"month": "Mar 2024", "impact": 61, "beneficiaries": 35000, "funds": 175000},
    {"month": "Apr 2024", "impact": 68, "beneficiaries": 42000, "funds": 220000},
    {"month": "May 2024", "impact": 74, "beneficiaries": 58000, "funds": 280000},
    {"month": "Jun 2024", "impact": 80, "beneficiaries": 70000, "funds": 330000},
    {"month": "Jul 2024", "impact": 85, "beneficiaries": 85000, "funds": 390000},
    {"month": "Aug 2024", "impact": 91, "beneficiaries": 95000, "funds": 450000},
]


# ─── Helper Functions ──────────────────────────────────────────────────────────

def compute_risk(project: dict) -> dict:
    risk = "Low"
    risk_score = 0
    reasons = []

    progress = project["completed_milestones"] / project["milestones"]
    if progress < 0.3:
        risk_score += 3
        reasons.append("Low milestone completion rate")

    efficiency = project["beneficiaries"] / (project["funds"] / 1000)
    if efficiency < 100:
        risk_score += 2
        reasons.append("Below-average efficiency score")

    if project["status"] == "Paused":
        risk_score += 3
        reasons.append("Project is currently paused")

    if project.get("monthly_growth", 0) < 0:
        risk_score += 2
        reasons.append("Negative growth trend detected")

    if risk_score >= 5:
        risk = "High"
    elif risk_score >= 3:
        risk = "Medium"

    return {"level": risk, "score": risk_score, "reasons": reasons}


def predict_future_impact(project: dict) -> dict:
    base = project["beneficiaries"]
    growth_rate = max(project.get("monthly_growth", 5), 1) / 100
    months = 6
    predicted = int(base * ((1 + growth_rate) ** months))
    delta = predicted - base
    funds_needed = int(project["funds"] * (1 + growth_rate * months) * 0.4)

    return {
        "predicted_beneficiaries_6m": predicted,
        "additional_reach": delta,
        "growth_rate_pct": round(growth_rate * 100, 1),
        "estimated_funds_needed": funds_needed,
        "confidence": "High" if growth_rate > 0.1 else "Medium",
    }


def compute_composite_score(project: dict) -> float:
    efficiency = project["beneficiaries"] / (project["funds"] / 1000)
    eff_norm = min(efficiency / 1000, 1.0)

    progress = project["completed_milestones"] / project["milestones"]

    impact_norm = project["impact_score"] / 10

    growth = project.get("monthly_growth", 0)
    growth_norm = min(max((growth + 10) / 30, 0), 1)

    composite = (impact_norm * 0.4 + eff_norm * 0.3 + progress * 0.2 + growth_norm * 0.1) * 10
    return round(composite, 2)


# ─── Endpoints ────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"message": "SSIT API v2.0 running", "version": "2.0.0"}


@app.get("/projects")
def get_projects(
    domain: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    priority: Optional[str] = Query(None),
    min_impact: Optional[float] = Query(None),
    max_impact: Optional[float] = Query(None),
):
    data = PROJECTS.copy()
    if domain:
        data = [p for p in data if p["domain"].lower() == domain.lower()]
    if status:
        data = [p for p in data if p["status"].lower() == status.lower()]
    if priority:
        data = [p for p in data if p.get("priority", "").lower() == priority.lower()]
    if search:
        q = search.lower()
        data = [p for p in data if q in p["name"].lower() or q in p["domain"].lower() or q in (p.get("lead") or "").lower()]
    if min_impact is not None:
        data = [p for p in data if p["impact_score"] >= min_impact]
    if max_impact is not None:
        data = [p for p in data if p["impact_score"] <= max_impact]

    enriched = []
    for p in data:
        ep = dict(p)
        ep["composite_score"] = compute_composite_score(p)
        ep["risk"] = compute_risk(p)
        ep["prediction"] = predict_future_impact(p)
        enriched.append(ep)

    return {"projects": enriched, "total": len(enriched)}


@app.get("/projects/{project_id}")
def get_project(project_id: str):
    for p in PROJECTS:
        if p["id"] == project_id:
            ep = dict(p)
            ep["composite_score"] = compute_composite_score(p)
            ep["risk"] = compute_risk(p)
            ep["prediction"] = predict_future_impact(p)
            ep["efficiency"] = round(p["beneficiaries"] / (p["funds"] / 1000), 2)
            ep["progress_pct"] = round((p["completed_milestones"] / p["milestones"]) * 100, 1)
            ep["monthly_trend"] = [
                {"month": f"M-{6-i}", "value": int(p["beneficiaries"] * (0.6 + i * 0.08))}
                for i in range(7)
            ]
            return ep
    return {"error": "Project not found"}


@app.get("/analyze")
def analyze():
    total = len(PROJECTS)
    total_funds = sum(p["funds"] for p in PROJECTS)
    total_beneficiaries = sum(p["beneficiaries"] for p in PROJECTS)

    top_project = max(PROJECTS, key=lambda p: p["impact_score"])
    domain_count: dict = {}
    for p in PROJECTS:
        domain_count[p["domain"]] = domain_count.get(p["domain"], 0) + 1
    best_domain = max(domain_count, key=lambda d: domain_count[d])
    efficiency = round(total_beneficiaries / (total_funds / 1000), 2)
    active = sum(1 for p in PROJECTS if p["status"] == "Active")
    completed = sum(1 for p in PROJECTS if p["status"] == "Completed")
    paused = sum(1 for p in PROJECTS if p["status"] == "Paused")
    avg_impact = round(sum(p["impact_score"] for p in PROJECTS) / total, 2)

    domain_distribution = [
        {"domain": k, "count": v, "percentage": round(v / total * 100, 1)}
        for k, v in domain_count.items()
    ]

    return {
        "top_project": {
            "name": top_project["name"],
            "impact_score": top_project["impact_score"],
            "domain": top_project["domain"],
            "status": top_project["status"],
        },
        "best_domain": best_domain,
        "total_projects": total,
        "total_funds": total_funds,
        "total_beneficiaries": total_beneficiaries,
        "efficiency_score": efficiency,
        "avg_impact_score": avg_impact,
        "status_breakdown": {"active": active, "completed": completed, "paused": paused},
        "domain_distribution": domain_distribution,
        "smart_insights": [
            f"🏆 '{top_project['name']}' leads with an impact score of {top_project['impact_score']}/10.",
            f"📊 '{best_domain}' is the most active domain with {domain_count[best_domain]} projects.",
            f"💰 Total investment of ₹{total_funds:,} is reaching {total_beneficiaries:,} beneficiaries.",
            f"⚡ Efficiency score of {efficiency} beneficiaries per ₹1,000 invested.",
            f"✅ {completed} projects completed successfully out of {total} total.",
            f"📈 Average impact score across all projects: {avg_impact}/10.",
        ],
    }


@app.get("/insights")
def get_insights():
    """AI-style insights: predictions, recommendations, trends, heatmap data."""
    total_funds = sum(p["funds"] for p in PROJECTS)
    total_ben = sum(p["beneficiaries"] for p in PROJECTS)

    # Domain stats
    domain_stats: dict = {}
    for p in PROJECTS:
        d = p["domain"]
        if d not in domain_stats:
            domain_stats[d] = {"count": 0, "funds": 0, "beneficiaries": 0, "scores": [], "growth": []}
        domain_stats[d]["count"] += 1
        domain_stats[d]["funds"] += p["funds"]
        domain_stats[d]["beneficiaries"] += p["beneficiaries"]
        domain_stats[d]["scores"].append(p["impact_score"])
        domain_stats[d]["growth"].append(p.get("monthly_growth", 0))

    heatmap = []
    for domain, stats in domain_stats.items():
        avg_score = round(sum(stats["scores"]) / len(stats["scores"]), 2)
        avg_growth = round(sum(stats["growth"]) / len(stats["growth"]), 2)
        ben_share = round(stats["beneficiaries"] / total_ben * 100, 1)
        fund_share = round(stats["funds"] / total_funds * 100, 1)
        intensity = min(int((ben_share / 30) * 100), 100)
        heatmap.append({
            "domain": domain,
            "count": stats["count"],
            "funds": stats["funds"],
            "beneficiaries": stats["beneficiaries"],
            "avg_score": avg_score,
            "avg_growth": avg_growth,
            "beneficiary_share": ben_share,
            "fund_share": fund_share,
            "intensity": intensity,
            "trend": "rising" if avg_growth > 10 else "stable" if avg_growth >= 0 else "declining",
        })
    heatmap.sort(key=lambda x: x["beneficiaries"], reverse=True)

    # Predictions for active projects
    predictions = []
    for p in [x for x in PROJECTS if x["status"] == "Active"]:
        pred = predict_future_impact(p)
        predictions.append({
            "project_id": p["id"],
            "project_name": p["name"],
            "domain": p["domain"],
            "current_beneficiaries": p["beneficiaries"],
            "predicted_6m": pred["predicted_beneficiaries_6m"],
            "additional_reach": pred["additional_reach"],
            "growth_rate": pred["growth_rate_pct"],
            "confidence": pred["confidence"],
        })
    predictions.sort(key=lambda x: x["additional_reach"], reverse=True)

    # Recommendations
    best_eff_domain = max(domain_stats, key=lambda d: domain_stats[d]["beneficiaries"] / (domain_stats[d]["funds"] / 1000) if domain_stats[d]["funds"] > 0 else 0)
    least_funded = min(domain_stats, key=lambda d: domain_stats[d]["funds"])
    highest_growth_proj = max(PROJECTS, key=lambda p: p.get("monthly_growth", 0))
    paused_projects = [p["name"] for p in PROJECTS if p["status"] == "Paused"]
    low_progress = [p for p in PROJECTS if p["status"] == "Active" and p["completed_milestones"] / p["milestones"] < 0.4]

    recommendations = [
        {
            "type": "opportunity",
            "icon": "💡",
            "title": f"Scale up {best_eff_domain} investments",
            "detail": f"{best_eff_domain} projects deliver the highest beneficiary-per-rupee efficiency. Increasing allocation here could maximize social ROI.",
            "priority": "High",
        },
        {
            "type": "warning",
            "icon": "⚠️",
            "title": f"Revive paused projects",
            "detail": f"{', '.join(paused_projects)} {'are' if len(paused_projects) > 1 else 'is'} currently paused. Delayed resumption risks losing community trust and donor confidence.",
            "priority": "High",
        },
        {
            "type": "insight",
            "icon": "📈",
            "title": f"Replicate {highest_growth_proj['name']} model",
            "detail": f"This project shows {highest_growth_proj.get('monthly_growth', 0)}% monthly growth — the fastest in the portfolio. Its approach should be studied and replicated.",
            "priority": "Medium",
        },
        {
            "type": "action",
            "icon": "🎯",
            "title": f"Boost milestone completion in {len(low_progress)} projects",
            "detail": f"{len(low_progress)} active projects are below 40% milestone completion. Targeted sprint planning could accelerate delivery.",
            "priority": "Medium",
        },
        {
            "type": "opportunity",
            "icon": "🌱",
            "title": f"Expand {least_funded} sector presence",
            "detail": f"{least_funded} is the least-funded domain but has growth potential. A pilot project could unlock new impact avenues.",
            "priority": "Low",
        },
    ]

    # Auto-generated narrative insight texts
    health_ben = domain_stats.get("Health", {}).get("beneficiaries", 0)
    health_share = round(health_ben / total_ben * 100, 1)
    education_projects = sum(1 for p in PROJECTS if p["domain"] == "Education")
    avg_composite = round(sum(compute_composite_score(p) for p in PROJECTS) / len(PROJECTS), 2)

    narratives = [
        f"Health projects are the top contributors, reaching {health_share}% of all beneficiaries — a clear indicator of portfolio priority.",
        f"Education domain has {education_projects} active projects, demonstrating strong commitment to long-term human capital development.",
        f"The portfolio's average composite score stands at {avg_composite}/10, reflecting a well-balanced mix of efficiency and impact.",
        f"Active projects are growing at an average of {round(sum(p.get('monthly_growth', 0) for p in PROJECTS if p['status'] == 'Active') / max(sum(1 for p in PROJECTS if p['status'] == 'Active'), 1), 1)}% per month.",
        f"With ₹{total_funds:,} deployed across {len(PROJECTS)} projects, the portfolio has achieved an efficiency of {round(total_ben / (total_funds / 1000), 1)} beneficiaries per ₹1,000.",
    ]

    # Risk summary
    high_risk = [p["name"] for p in PROJECTS if compute_risk(p)["level"] == "High"]
    medium_risk = [p["name"] for p in PROJECTS if compute_risk(p)["level"] == "Medium"]

    return {
        "heatmap": heatmap,
        "predictions": predictions,
        "recommendations": recommendations,
        "narratives": narratives,
        "risk_summary": {
            "high_risk_projects": high_risk,
            "medium_risk_projects": medium_risk,
            "low_risk_count": len(PROJECTS) - len(high_risk) - len(medium_risk),
        },
        "portfolio_health": {
            "overall_score": avg_composite,
            "trend": "improving",
            "active_ratio": round(sum(1 for p in PROJECTS if p["status"] == "Active") / len(PROJECTS) * 100, 1),
        },
    }


@app.get("/timeline")
def get_timeline():
    return {"timeline": IMPACT_TIMELINE}


@app.get("/domains")
def get_domains():
    domains = list(set(p["domain"] for p in PROJECTS))
    return {"domains": sorted(domains)}


@app.get("/stats/kpi")
def get_kpi():
    total_funds = sum(p["funds"] for p in PROJECTS)
    total_beneficiaries = sum(p["beneficiaries"] for p in PROJECTS)
    avg_impact = round(sum(p["impact_score"] for p in PROJECTS) / len(PROJECTS), 2)
    active = sum(1 for p in PROJECTS if p["status"] == "Active")
    avg_growth = round(sum(p.get("monthly_growth", 0) for p in PROJECTS if p["status"] == "Active") / max(active, 1), 1)
    return {
        "total_projects": len(PROJECTS),
        "total_funds": total_funds,
        "total_beneficiaries": total_beneficiaries,
        "avg_impact_score": avg_impact,
        "active_projects": active,
        "avg_monthly_growth": avg_growth,
    }
