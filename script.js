// ==============================
// DOM ELEMENTS
// ==============================

const fullName = document.getElementById("fullName");
const jobTitle = document.getElementById("jobTitle");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const linkedin = document.getElementById("linkedin");
const website = document.getElementById("website");
const locationField = document.getElementById("location");
const summary = document.getElementById("summary");

const previewName =
document.getElementById("previewName");

const previewTitle =
document.getElementById("previewTitle");

const previewSummary =
document.getElementById("previewSummary");

const previewContact =
document.getElementById("previewContact");

const previewPhoto =
document.getElementById("previewPhoto");

const templateSelect =
document.getElementById("templateSelect");

const cvPreview =
document.getElementById("cvPreview");

// ==============================
// LIVE CV RENDER
// ==============================

function updatePreview() {

    previewName.textContent =
        fullName.value || "Your Name";

    previewTitle.textContent =
        jobTitle.value || "Professional Title";

    previewSummary.textContent =
        summary.value;

    previewContact.innerHTML = `
        ${email.value}<br>
        ${phone.value}<br>
        ${locationField.value}<br>
        ${linkedin.value}<br>
        ${website.value}
    `;

    renderSkills();
}

[
fullName,
jobTitle,
email,
phone,
linkedin,
website,
locationField,
summary
].forEach(el => {

    el.addEventListener(
        "input",
        updatePreview
    );

});

// ==============================
// PROFILE PHOTO
// ==============================

document
.getElementById("photoUpload")
.addEventListener("change",

function(event){

    const file =
    event.target.files[0];

    if(!file) return;

    const reader =
    new FileReader();

    reader.onload =
    function(e){

        previewPhoto.src =
        e.target.result;

    };

    reader.readAsDataURL(file);

});

// ==============================
// SKILLS
// ==============================

function renderSkills(){

    const container =
    document.getElementById(
        "previewSkills"
    );

    container.innerHTML = "";

    const items =
    document
    .getElementById("skills")
    .value
    .split(",");

    items.forEach(skill => {

        if(skill.trim() !== ""){

            const span =
            document.createElement("span");

            span.className =
            "skill-tag";

            span.textContent =
            skill.trim();

            container.appendChild(span);

        }

    });

}

document
.getElementById("skills")
.addEventListener(
    "input",
    renderSkills
);

// ==============================
// TEMPLATE SWITCHER
// ==============================

templateSelect
.addEventListener(
    "change",

function(){

    cvPreview.classList.remove(
        "corporate-template",
        "academic-template"
    );

    if(
        this.value === "academic"
    ){

        cvPreview.classList.add(
            "academic-template"
        );

    }else{

        cvPreview.classList.add(
            "corporate-template"
        );

    }

});

// ==============================
// DARK MODE
// ==============================

document
.getElementById(
    "darkModeBtn"
)
.addEventListener(
    "click",

function(){

    document.body.classList.toggle(
        "dark-mode"
    );

});

// ==============================
// PDF EXPORT
// ==============================

document
.getElementById(
    "downloadPdfBtn"
)
.addEventListener(

"click",

function(){

    const element =
    document.getElementById(
        "cvPreview"
    );

    const options = {

        margin:0.3,

        filename:
        "My_CV.pdf",

        image:{
            type:"jpeg",
            quality:1
        },

        html2canvas:{
            scale:2
        },

        jsPDF:{
            unit:"in",
            format:"a4",
            orientation:"portrait"
        }

    };

    html2pdf()
    .set(options)
    .from(element)
    .save();

});

updatePreview();

// ======================================
// EDUCATION SECTION
// ======================================

document
.getElementById("addEducationBtn")
.addEventListener("click", addEducation);

function addEducation(){

    const container =
    document.getElementById(
        "educationContainer"
    );

    const card =
    document.createElement("div");

    card.className = "dynamic-card";

    card.innerHTML = `
        <input type="text"
            class="edu-degree"
            placeholder="Degree">

        <input type="text"
            class="edu-school"
            placeholder="Institution">

        <input type="text"
            class="edu-year"
            placeholder="Year">

        <button
            class="remove-btn"
            type="button">

            Remove

        </button>
    `;

    card.querySelector(".remove-btn")
        .addEventListener(
            "click",
            function(){

                card.remove();
                renderEducation();

            }
        );

    card.addEventListener(
        "input",
        renderEducation
    );

    container.appendChild(card);

}

// ======================================
// EXPERIENCE SECTION
// ======================================

document
.getElementById("addExperienceBtn")
.addEventListener(
    "click",
    addExperience
);

function addExperience(){

    const container =
    document.getElementById(
        "experienceContainer"
    );

    const card =
    document.createElement("div");

    card.className =
    "dynamic-card";

    card.innerHTML = `
        <input type="text"
            class="job-title"
            placeholder="Job Title">

        <input type="text"
            class="company"
            placeholder="Company">

        <input type="text"
            class="job-dates"
            placeholder="Dates">

        <textarea
            class="job-desc"
            rows="4"
            placeholder="Responsibilities">
        </textarea>

        <button
            class="remove-btn"
            type="button">

            Remove

        </button>
    `;

    card.querySelector(
        ".remove-btn"
    ).addEventListener(

        "click",

        function(){

            card.remove();
            renderExperience();

        }

    );

    card.addEventListener(
        "input",
        renderExperience
    );

    container.appendChild(card);

}

// ======================================
// PROJECTS
// ======================================

document
.getElementById("addProjectBtn")
.addEventListener(
    "click",
    addProject
);

function addProject(){

    const container =
    document.getElementById(
        "projectContainer"
    );

    const card =
    document.createElement("div");

    card.className =
    "dynamic-card";

    card.innerHTML = `
        <input type="text"
            class="project-name"
            placeholder="Project Title">

        <textarea
            class="project-desc"
            rows="4"
            placeholder="Project Description">
        </textarea>

        <button
            class="remove-btn"
            type="button">

            Remove

        </button>
    `;

    card.querySelector(
        ".remove-btn"
    ).addEventListener(

        "click",

        function(){

            card.remove();
            renderProjects();

        }

    );

    card.addEventListener(
        "input",
        renderProjects
    );

    container.appendChild(card);

}

// ======================================
// RENDER EDUCATION
// ======================================

function renderEducation(){

    const preview =
    document.getElementById(
        "previewEducation"
    );

    preview.innerHTML = "";

    document
    .querySelectorAll(
        "#educationContainer .dynamic-card"
    )
    .forEach(card => {

        const degree =
        card.querySelector(
            ".edu-degree"
        ).value;

        const school =
        card.querySelector(
            ".edu-school"
        ).value;

        const year =
        card.querySelector(
            ".edu-year"
        ).value;

        preview.innerHTML += `
            <div class="cv-item">

                <h4>${degree}</h4>

                <div class="meta">

                    ${school}
                    ${year}

                </div>

            </div>
        `;
    });

}

// ======================================
// RENDER EXPERIENCE
// ======================================

function renderExperience(){

    const preview =
    document.getElementById(
        "previewExperience"
    );

    preview.innerHTML = "";

    document
    .querySelectorAll(
        "#experienceContainer .dynamic-card"
    )
    .forEach(card => {

        const title =
        card.querySelector(
            ".job-title"
        ).value;

        const company =
        card.querySelector(
            ".company"
        ).value;

        const dates =
        card.querySelector(
            ".job-dates"
        ).value;

        const description =
        card.querySelector(
            ".job-desc"
        ).value;

        preview.innerHTML += `
            <div class="cv-item">

                <h4>
                    ${title}
                </h4>

                <div class="meta">

                    ${company}
                    |
                    ${dates}

                </div>

                <p>
                    ${description}
                </p>

            </div>
        `;
    });

}

// ======================================
// RENDER PROJECTS
// ======================================

function renderProjects(){

    const preview =
    document.getElementById(
        "previewProjects"
    );

    preview.innerHTML = "";

    document
    .querySelectorAll(
        "#projectContainer .dynamic-card"
    )
    .forEach(card => {

        const title =
        card.querySelector(
            ".project-name"
        ).value;

        const description =
        card.querySelector(
            ".project-desc"
        ).value;

        preview.innerHTML += `
            <div class="cv-item">

                <h4>
                    ${title}
                </h4>

                <p>
                    ${description}
                </p>

            </div>
        `;
    });

}

// ======================================
// CERTIFICATIONS
// ======================================

document
.getElementById(
    "certifications"
)
.addEventListener(
    "input",

    function(){

        const target =
        document.getElementById(
            "previewCertifications"
        );

        target.innerHTML =
        this.value.replaceAll(
            "\n",
            "<br>"
        );

    }

);

// ======================================
// DOCX EXPORT
// ======================================

document
.getElementById(
    "downloadDocxBtn"
)
.addEventListener(
    "click",

    async function(){

        const {
            Document,
            Packer,
            Paragraph,
            HeadingLevel
        } = docx;

        const doc =
        new Document({

            sections:[{

                children:[

                    new Paragraph({
                        text:
                        fullName.value,
                        heading:
                        HeadingLevel.TITLE
                    }),

                    new Paragraph({
                        text:
                        jobTitle.value
                    }),

                    new Paragraph({
                        text:
                        email.value
                    }),

                    new Paragraph({
                        text:
                        phone.value
                    }),

                    new Paragraph({
                        text:
                        locationField.value
                    }),

                    new Paragraph({
                        text:
                        " "
                    }),

                    new Paragraph({
                        text:
                        "Professional Summary",
                        heading:
                        HeadingLevel.HEADING_1
                    }),

                    new Paragraph({
                        text:
                        summary.value
                    })

                ]

            }]

        });

        const blob =
        await Packer.toBlob(doc);

        const link =
        document.createElement(
            "a"
        );

        link.href =
        URL.createObjectURL(blob);

        link.download =
        "Professional_CV.docx";

        link.click();

    }

);

// ======================================
// INITIAL STARTUP
// ======================================

renderSkills();
renderEducation();
renderExperience();
renderProjects();