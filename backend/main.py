from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session
from db import Base, engine, get_db
from models import Project, Note

Base.metadata.create_all(engine)

app = FastAPI(title="Portfolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def project_summary(p: Project) -> dict:
    return {"slug": p.slug, "title": p.title, "overview": p.overview, "tech": p.tech, "is_private": p.is_private}


def project_full(p: Project) -> dict:
    return {
        **project_summary(p),
        "problem": p.problem, "why_interesting": p.why_interesting, "thought_process": p.thought_process,
        "solution": p.solution, "results": p.results, "learned": p.learned, "improve": p.improve,
        "github": p.github, "demo": p.demo,
    }


@app.get("/")
def root():
    return {"message": "Portfolio API is running", "docs": "/docs", "projects": "/projects"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/projects")
def list_projects(db: Session = Depends(get_db)):
    rows = db.scalars(select(Project).order_by(Project.created_at.desc())).all()
    return [project_summary(p) for p in rows]


@app.get("/projects/{slug}")
def get_project(slug: str, db: Session = Depends(get_db)):
    p = db.scalar(select(Project).where(Project.slug == slug))
    if not p:
        raise HTTPException(404, "Project not found")
    if p.is_private:
        # The server never sends the details of a private project, only the public summary.
        return {**project_summary(p), "locked": True}
    return {**project_full(p), "locked": False}


@app.get("/notes")
def list_notes(db: Session = Depends(get_db)):
    rows = db.scalars(select(Note).order_by(Note.created_at.desc())).all()
    return [{"slug": n.slug, "title": n.title, "tag": n.tag, "excerpt": n.excerpt} for n in rows]


@app.get("/notes/{slug}")
def get_note(slug: str, db: Session = Depends(get_db)):
    n = db.scalar(select(Note).where(Note.slug == slug))
    if not n:
        raise HTTPException(404, "Note not found")
    return {"slug": n.slug, "title": n.title, "tag": n.tag, "excerpt": n.excerpt, "body": n.body}