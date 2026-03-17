import pdfplumber

skills_list = [
    "Python","Java","SQL","HTML","CSS",
    "JavaScript","React","Node","AWS",
    "Docker","Machine Learning","Excel"
]

def extract_skills(file_path):

    text = ""

    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            content = page.extract_text()
            if content:
                text += content

    found_skills = []

    for skill in skills_list:
        if skill.lower() in text.lower():
            found_skills.append(skill)

    return found_skills