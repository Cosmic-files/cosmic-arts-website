import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType,
  convertInchesToTwip,
  UnderlineType,
  PageOrientation,
  VerticalAlign,
} from "docx";
import { saveAs } from "file-saver";

// ── Colour palette (matching the purple-themed design) ───────
const PURPLE_DARK  = "2E1760"; // deep purple header
const PURPLE_MID   = "5B2D8E"; // medium purple accents
const PURPLE_LIGHT = "EDE7F6"; // very light purple tint for rows
const GOLD         = "D4AF37"; // gold accent
const WHITE        = "FFFFFF";
const GREY_LIGHT   = "F8F4FF"; // near-white with purple tint
const GREY_MED     = "E8E0F5"; // medium purple-tinted grey
const TEXT_DARK    = "1A0533"; // almost black for body text
const TEXT_MED     = "4A3060"; // medium purple for labels



// ── Helper: section heading with purple left bar ─────────────
function sectionHeading(text: string): Paragraph[] {
  return [
    new Paragraph({
      children: [
        new TextRun({
          text: `  ${text.toUpperCase()}`,
          bold: true,
          color: WHITE,
          size: 22,
          font: "Calibri",
        }),
      ],
      shading: { type: ShadingType.CLEAR, fill: PURPLE_DARK, color: PURPLE_DARK },
      spacing: { before: 260, after: 80 },
      border: {
        left: { color: GOLD, size: 24, style: BorderStyle.THICK },
      },
    }),
  ];
}

// ── Helper: two-column field row ─────────────────────────────
function fieldRow(label: string, hint = "____________________________"): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({ text: `  ${label}`, bold: true, size: 20, font: "Calibri", color: TEXT_MED }),
      new TextRun({ text: "  :  ", size: 20, color: "BBBBBB" }),
      new TextRun({
        text: hint,
        size: 20,
        font: "Calibri",
        color: "AAAAAA",
        underline: { type: UnderlineType.SINGLE, color: "DDDDDD" },
      }),
    ],
    shading: { type: ShadingType.CLEAR, fill: GREY_LIGHT, color: GREY_LIGHT },
    spacing: { after: 60 },
    indent: { left: 80 },
  });
}

// ── Helper: bullet point ─────────────────────────────────────
function bullet(text: string): Paragraph {
  return new Paragraph({
    children: [new TextRun({ text, size: 20, font: "Calibri", color: TEXT_DARK })],
    bullet: { level: 0 },
    spacing: { after: 60 },
    indent: { left: 160 },
  });
}

// ── Helper: italic hint paragraph ────────────────────────────
function hint(text: string): Paragraph {
  return new Paragraph({
    children: [new TextRun({ text, size: 18, font: "Calibri", color: "AAAAAA", italics: true })],
    spacing: { after: 80 },
    indent: { left: 80 },
  });
}

// ── Helper: blank line ───────────────────────────────────────
function blank(after = 120): Paragraph {
  return new Paragraph({ children: [new TextRun({ text: "", size: 20 })], spacing: { after } });
}

// ── Education table ──────────────────────────────────────────
function educationTable(): Table {
  const headers = ["Qualification", "Board / University", "Institution", "Year", "Marks / %"];
  const rows = [
    "Degree (B.Tech / BCA / BSc etc.)",
    "Diploma / ITI (if any)",
    "Class XII (PUC / HSC)",
    "Class X (SSLC / SSC)",
  ];

  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) =>
      new TableCell({
        shading: { type: ShadingType.CLEAR, fill: PURPLE_DARK, color: PURPLE_DARK },
        width: i === 0 ? { size: 30, type: WidthType.PERCENTAGE }
             : i === 1 || i === 2 ? { size: 25, type: WidthType.PERCENTAGE }
             : { size: 10, type: WidthType.PERCENTAGE },
        children: [
          new Paragraph({
            children: [new TextRun({ text: h, bold: true, color: WHITE, size: 18, font: "Calibri" })],
            alignment: AlignmentType.CENTER,
          }),
        ],
        margins: { top: 60, bottom: 60, left: 80, right: 80 },
        verticalAlign: VerticalAlign.CENTER,
      })
    ),
  });

  const dataRows = rows.map((row, i) =>
    new TableRow({
      children: [
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: i % 2 === 0 ? WHITE : GREY_MED, color: "auto" },
          children: [new Paragraph({ children: [new TextRun({ text: row, size: 18, font: "Calibri", color: TEXT_DARK })] })],
          margins: { top: 50, bottom: 50, left: 80, right: 80 },
        }),
        ...["", "", "", ""].map(() =>
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: i % 2 === 0 ? WHITE : GREY_MED, color: "auto" },
            children: [new Paragraph({ children: [new TextRun({ text: "", size: 18 })] })],
            margins: { top: 50, bottom: 50, left: 80, right: 80 },
          })
        ),
      ],
    })
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows],
    borders: {
      top:           { color: PURPLE_MID, size: 4, style: BorderStyle.SINGLE },
      bottom:        { color: PURPLE_MID, size: 4, style: BorderStyle.SINGLE },
      left:          { color: PURPLE_MID, size: 4, style: BorderStyle.SINGLE },
      right:         { color: PURPLE_MID, size: 4, style: BorderStyle.SINGLE },
      insideHorizontal:       { color: PURPLE_LIGHT, size: 2, style: BorderStyle.SINGLE },
      insideVertical:       { color: PURPLE_LIGHT, size: 2, style: BorderStyle.SINGLE },
    },
  });
}

// ── Certifications table ─────────────────────────────────────
function certTable(): Table {
  const headers = ["Certification / Course", "Issuing Organisation", "Year"];
  const rows = 3;

  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h) =>
      new TableCell({
        shading: { type: ShadingType.CLEAR, fill: PURPLE_MID, color: PURPLE_MID },
        children: [
          new Paragraph({
            children: [new TextRun({ text: h, bold: true, color: WHITE, size: 18, font: "Calibri" })],
            alignment: AlignmentType.CENTER,
          }),
        ],
        margins: { top: 50, bottom: 50, left: 80, right: 80 },
      })
    ),
  });

  const dataRows = Array.from({ length: rows }, (_, i) =>
    new TableRow({
      children: headers.map(() =>
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: i % 2 === 0 ? WHITE : GREY_LIGHT, color: "auto" },
          children: [new Paragraph({ children: [new TextRun({ text: "", size: 18 })] })],
          margins: { top: 50, bottom: 50, left: 80, right: 80 },
        })
      ),
    })
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows],
    borders: {
      top: { color: PURPLE_MID, size: 4, style: BorderStyle.SINGLE },
      bottom: { color: PURPLE_MID, size: 4, style: BorderStyle.SINGLE },
      left: { color: PURPLE_MID, size: 4, style: BorderStyle.SINGLE },
      right: { color: PURPLE_MID, size: 4, style: BorderStyle.SINGLE },
      insideHorizontal: { color: PURPLE_LIGHT, size: 2, style: BorderStyle.SINGLE },
      insideVertical: { color: PURPLE_LIGHT, size: 2, style: BorderStyle.SINGLE },
    },
  });
}

// ── Reference block ──────────────────────────────────────────
function referenceBlock(num: number): Paragraph[] {
  return [
    new Paragraph({
      children: [new TextRun({ text: `  Reference ${num}`, bold: true, size: 20, font: "Calibri", color: PURPLE_MID })],
      shading: { type: ShadingType.CLEAR, fill: GREY_MED, color: GREY_MED },
      spacing: { before: 80, after: 60 },
    }),
    fieldRow("Name"),
    fieldRow("Designation"),
    fieldRow("Organisation"),
    fieldRow("Contact Number"),
    blank(80),
  ];
}

// ── Main generator ───────────────────────────────────────────
export async function generateResumeDocx(role: string = "Applied Position") {
  const doc = new Document({
    styles: {
      paragraphStyles: [
        { id: "Normal", name: "Normal", run: { font: "Calibri", size: 20, color: TEXT_DARK } },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { orientation: PageOrientation.PORTRAIT },
            margin: {
              top:    convertInchesToTwip(0.6),
              bottom: convertInchesToTwip(0.8),
              left:   convertInchesToTwip(0.9),
              right:  convertInchesToTwip(0.9),
            },
          },
        },
        children: [

          // ══ HEADER BLOCK ════════════════════════════════════
          // Studio name bar
          new Paragraph({
            children: [
              new TextRun({ text: "✦  COSMIC ARTS STUDIO  ✦", bold: true, size: 32, color: GOLD, font: "Calibri" }),
            ],
            alignment: AlignmentType.CENTER,
            shading: { type: ShadingType.CLEAR, fill: PURPLE_DARK, color: PURPLE_DARK },
            spacing: { before: 0, after: 0 },
            border: { bottom: { color: GOLD, size: 8, style: BorderStyle.THICK } },
          }),

          // Subtitle bar
          new Paragraph({
            children: [
              new TextRun({ text: "APPLICATION FOR: ", bold: true, size: 20, color: PURPLE_LIGHT, font: "Calibri" }),
              new TextRun({ text: role.toUpperCase(), bold: true, size: 20, color: GOLD, font: "Calibri" }),
            ],
            alignment: AlignmentType.CENTER,
            shading: { type: ShadingType.CLEAR, fill: "1A0A30", color: "1A0A30" },
            spacing: { after: 0 },
          }),

          // Name + Photo row using a 2-column table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
              left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
              insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
            },
            rows: [
              new TableRow({
                children: [
                  // Left — name & role
                  new TableCell({
                    width: { size: 72, type: WidthType.PERCENTAGE },
                    shading: { type: ShadingType.CLEAR, fill: PURPLE_LIGHT, color: PURPLE_LIGHT },
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: "[FULL NAME]", bold: true, size: 40, color: PURPLE_DARK, font: "Calibri" })],
                        spacing: { before: 120, after: 40 },
                        indent: { left: 120 },
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: "[Role / Designation]", italics: true, size: 22, color: PURPLE_MID, font: "Calibri" })],
                        spacing: { after: 80 },
                        indent: { left: 120 },
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({ text: "📧 ", size: 20 }),
                          new TextRun({ text: "[email@example.com]", size: 20, color: TEXT_MED, font: "Calibri" }),
                          new TextRun({ text: "    📞 ", size: 20 }),
                          new TextRun({ text: "[+91 XXXXX XXXXX]", size: 20, color: TEXT_MED, font: "Calibri" }),
                        ],
                        spacing: { after: 60 },
                        indent: { left: 120 },
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({ text: "📍 ", size: 20 }),
                          new TextRun({ text: "[City, State, India]", size: 20, color: TEXT_MED, font: "Calibri" }),
                        ],
                        spacing: { after: 120 },
                        indent: { left: 120 },
                      }),
                    ],
                    margins: { top: 0, bottom: 0, left: 0, right: 0 },
                    verticalAlign: VerticalAlign.CENTER,
                  }),
                  // Right — photo placeholder
                  new TableCell({
                    width: { size: 28, type: WidthType.PERCENTAGE },
                    shading: { type: ShadingType.CLEAR, fill: GREY_MED, color: GREY_MED },
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: "PASTE PHOTO HERE", bold: true, size: 16, color: PURPLE_MID, font: "Calibri" })],
                        alignment: AlignmentType.CENTER,
                        spacing: { before: 180, after: 20 },
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: "(Passport Size)", italics: true, size: 14, color: "AAAAAA", font: "Calibri" })],
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 180 },
                      }),
                    ],
                    margins: { top: 40, bottom: 40, left: 40, right: 40 },
                    verticalAlign: VerticalAlign.CENTER,
                  }),
                ],
              }),
            ],
          }),
          blank(40),

          // ══ 1. PERSONAL INFORMATION ═════════════════════════
          ...sectionHeading("1. Personal Information"),
          fieldRow("Father's Name"),
          fieldRow("Mother's Name"),
          fieldRow("Date of Birth", "DD / MM / YYYY"),
          fieldRow("Age"),
          fieldRow("Gender", "Male  /  Female  /  Other"),
          fieldRow("Nationality", "Indian"),
          fieldRow("Religion"),
          fieldRow("Caste / Category", "General  /  OBC  /  SC  /  ST"),
          fieldRow("Marital Status", "Single  /  Married"),
          fieldRow("Languages Known", "e.g. Tulu, Kannada, English, Hindi"),
          blank(40),

          // ══ 2. CONTACT DETAILS ══════════════════════════════
          ...sectionHeading("2. Contact Details"),
          fieldRow("Mobile Number"),
          fieldRow("Email Address"),
          fieldRow("Present Address"),
          fieldRow("Permanent Address", "(if different from above)"),
          fieldRow("PIN Code"),
          fieldRow("State"),
          blank(40),

          // ══ 3. ARTISTIC SKILLS ══════════════════════════════
          ...sectionHeading("3. Artistic Skills"),
          fieldRow("Primary Medium", "e.g. Digital Illustration, Oil Painting, Sculpture"),
          fieldRow("Other Art Skills", "e.g. Sketching, Watercolour, Engraving, Clay Work"),
          fieldRow("Software / Digital Tools", "e.g. Photoshop, Illustrator, Procreate, Blender"),
          fieldRow("Teaching Skills", "e.g. Lesson Planning, Studio Management"),
          blank(40),

          // ══ 4. EDUCATIONAL QUALIFICATIONS ═══════════════════
          ...sectionHeading("4. Educational Qualifications"),
          educationTable(),
          blank(40),

          // ══ 5. CERTIFICATIONS & TRAINING ════════════════════
          ...sectionHeading("5. Certifications & Training"),
          certTable(),
          hint("(Include NCC, NSS, workshops, online courses, etc.)"),
          blank(40),

          // ══ 6. PROFESSIONAL EXPERIENCE ══════════════════════
          ...sectionHeading("6. Professional Experience  (if any)"),
          fieldRow("Organisation / Studio"),
          fieldRow("Designation / Role"),
          fieldRow("Duration", "From: ____________  To: ____________"),
          fieldRow("Type", "Full-time  /  Part-time  /  Freelance"),
          new Paragraph({
            children: [new TextRun({ text: "  Key Responsibilities:", bold: true, size: 20, font: "Calibri", color: TEXT_MED })],
            spacing: { before: 80, after: 60 },
            indent: { left: 80 },
          }),
          bullet(""),
          bullet(""),
          bullet(""),
          hint("(Add additional entries on a separate sheet if needed)"),
          blank(40),

          // ══ 7. PROJECTS & PORTFOLIO ═════════════════════════
          ...sectionHeading("7. Projects & Portfolio Experience"),
          new Paragraph({
            children: [new TextRun({ text: "  Project / Artwork Title 1:", bold: true, size: 20, font: "Calibri", color: TEXT_MED })],
            spacing: { before: 60, after: 40 },
            indent: { left: 80 },
          }),
          fieldRow("Description / Medium"),
          fieldRow("Portfolio / Drive Link"),
          blank(40),
          new Paragraph({
            children: [new TextRun({ text: "  Project / Artwork Title 2:", bold: true, size: 20, font: "Calibri", color: TEXT_MED })],
            spacing: { before: 40, after: 40 },
            indent: { left: 80 },
          }),
          fieldRow("Description / Medium"),
          fieldRow("Portfolio / Drive Link"),
          hint("(Add Instagram / Behance / YouTube links below)"),
          fieldRow("Instagram / Behance"),
          fieldRow("YouTube / Website"),
          blank(40),

          // ══ 8. ACHIEVEMENTS ═════════════════════════════════
          ...sectionHeading("8. Achievements & Extra-Curricular Activities"),
          bullet(""),
          bullet(""),
          bullet(""),
          bullet(""),
          blank(40),

          // ══ 9. HOBBIES & INTERESTS ══════════════════════════
          ...sectionHeading("9. Hobbies & Interests"),
          hint("e.g. Stargazing, Digital Art, Photography, Reading (Art Theory / Sci-Fi), Astrophotography"),
          fieldRow("Hobbies"),
          blank(40),

          // ══ 10. REFERENCES ══════════════════════════════════
          ...sectionHeading("10. References"),
          ...referenceBlock(1),
          ...referenceBlock(2),

          // ══ 11. DECLARATION ═════════════════════════════════
          ...sectionHeading("11. Declaration"),
          new Paragraph({
            children: [
              new TextRun({
                text: "I hereby declare that all the information provided above is true, complete, and correct to the best of my knowledge and belief. I understand that any false or misleading information may disqualify my application from consideration at Cosmic Arts Studio.",
                size: 20,
                font: "Calibri",
                color: TEXT_DARK,
              }),
            ],
            shading: { type: ShadingType.CLEAR, fill: GREY_LIGHT, color: GREY_LIGHT },
            spacing: { before: 80, after: 200 },
            indent: { left: 80, right: 80 },
          }),

          fieldRow("Place"),
          fieldRow("Date", "DD / MM / YYYY"),
          blank(400),

          new Paragraph({
            children: [
              new TextRun({ text: "Signature: ", bold: true, size: 20, font: "Calibri", color: PURPLE_MID }),
              new TextRun({ text: "__________________________  ", size: 20, color: "CCCCCC", underline: { type: UnderlineType.SINGLE } }),
              new TextRun({ text: "  Full Name: ", bold: true, size: 20, font: "Calibri", color: PURPLE_MID }),
              new TextRun({ text: "__________________________", size: 20, color: "CCCCCC", underline: { type: UnderlineType.SINGLE } }),
            ],
            spacing: { after: 120 },
            indent: { left: 80 },
          }),

          // ══ Footer ══════════════════════════════════════════
          new Paragraph({
            children: [new TextRun({ text: "", size: 4 })],
            border: { top: { color: GOLD, size: 6, style: BorderStyle.THICK } },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: "FOR USE ONLY FOR THE JOB APPLICATION OF COSMIC ARTS STUDIO",
                size: 16,
                bold: true,
                color: PURPLE_MID,
                font: "Calibri",
                italics: true,
              }),
            ],
            alignment: AlignmentType.CENTER,
            shading: { type: ShadingType.CLEAR, fill: PURPLE_LIGHT, color: PURPLE_LIGHT },
            spacing: { before: 60, after: 60 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: "Naithady House, Kuriya Post, Puttur TQ, DK Dist, Karnataka — 574 203  |  care@cosmicartsstudio.in",
                size: 14,
                color: "999999",
                font: "Calibri",
                italics: true,
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 0 },
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, "Cosmic_Arts_Studio_Resume_Format.docx");
}
