from db import SessionLocal, Base, engine
from models import Project, Note

Base.metadata.create_all(engine)
db = SessionLocal()

if db.query(Project).count() == 0:
    db.add_all([
        Project(slug="project-one", title="Project title one", overview="PLACEHOLDER: a short overview.",
                problem="PLACEHOLDER", why_interesting="PLACEHOLDER", thought_process="PLACEHOLDER",
                solution="PLACEHOLDER", tech=["Technology one"], results="PLACEHOLDER",
                learned="PLACEHOLDER", improve="PLACEHOLDER", github="#", demo="#"),
        Project(slug="project-two", title="Private project (test)", overview="PLACEHOLDER: public description only.",
                problem="SECRET DETAIL", tech=["Technology two"], is_private=True),
    ])
if db.query(Note).count() == 0:
    db.add(Note(slug="note-one", title="Note title one", tag="Learning",
                excerpt="PLACEHOLDER: opening line.", body="PLACEHOLDER: first paragraph.\n\nPLACEHOLDER: second paragraph."))
db.commit()
db.close()
print("Seeded.")