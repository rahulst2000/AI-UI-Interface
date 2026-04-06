from pathlib import Path


def main() -> None:
    try:
        from reportlab.lib import colors
        from reportlab.lib.pagesizes import A4
        from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
        from reportlab.lib.units import inch
        from reportlab.platypus import ListFlowable, ListItem, Paragraph, SimpleDocTemplate, Spacer
    except Exception as exc:
        raise SystemExit(
            "reportlab is required to generate the PDF. Install it with: pip install reportlab"
        ) from exc

    output_path = Path("PROJECT_REQUIREMENTS.pdf")
    doc = SimpleDocTemplate(
        str(output_path),
        pagesize=A4,
        rightMargin=0.7 * inch,
        leftMargin=0.7 * inch,
        topMargin=0.75 * inch,
        bottomMargin=0.75 * inch,
        title="Project Requirements",
    )

    styles = getSampleStyleSheet()
    title_style = styles["Title"]
    heading_style = ParagraphStyle(
        "Heading",
        parent=styles["Heading2"],
        textColor=colors.HexColor("#14213D"),
        spaceBefore=12,
        spaceAfter=8,
    )
    body_style = ParagraphStyle(
        "Body",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=10.5,
        leading=15,
        spaceAfter=6,
        textColor=colors.HexColor("#1F2430"),
    )

    bullet_style = ParagraphStyle(
        "BulletBody",
        parent=body_style,
        leftIndent=8,
        bulletIndent=0,
        spaceAfter=3,
    )

    story = [
        Paragraph("CampusPe Chat UI Project Requirements", title_style),
        Spacer(1, 8),
        Paragraph(
            "This PDF captures the implementation requirements and deliverables for the AI chat UI assignment.",
            body_style,
        ),
    ]

    sections = [
        (
            "Required Technologies",
            [
                "HTML5, CSS3, JavaScript, jQuery, and Bootstrap 5",
                "Font Awesome for icons",
                "Google Fonts for typography",
            ],
        ),
        (
            "Core Functional Requirements",
            [
                "Semantic layout with sidebar, topbar, welcome screen, messages area, typing indicator, and composer",
                "Dark sidebar with 260px width, New Chat button, history list, and user profile section",
                "Welcome screen with large icon and 4 clickable suggestion cards",
                "Message system with addMessage(text, sender), timestamps, avatars, and auto-scroll",
                "Textarea with auto-resize, disabled-empty send state, Enter to send, and Shift + Enter for newline",
                "Mock AI response flow with 1 to 2 second delay and animated typing indicator",
                "Mobile sidebar toggle with overlay and responsive layouts from 320px to 1920px",
            ],
        ),
        (
            "Design Requirements",
            [
                "Modern assistant-inspired styling",
                "Professional typography and strong visual hierarchy",
                "Clear distinction between user and assistant messages",
                "Smooth animations, hover states, and polished transitions",
                "Accessible contrast and mobile-friendly spacing",
            ],
        ),
        (
            "Code Quality Requirements",
            [
                "Separate HTML, CSS, and JavaScript files",
                "Use CSS variables for theme values",
                "Meaningful naming and maintainable structure",
                "No inline styles and no avoidable console errors",
            ],
        ),
        (
            "Deliverables",
            [
                "index.html",
                "css/style.css",
                "js/chat.js",
                "README.md",
                "screenshots/ directory",
                "PROJECT_REQUIREMENTS.md",
                "PROJECT_REQUIREMENTS.pdf",
            ],
        ),
    ]

    for heading, bullets in sections:
        story.append(Paragraph(heading, heading_style))
        items = [
            ListItem(Paragraph(bullet, bullet_style), leftIndent=10) for bullet in bullets
        ]
        story.append(
            ListFlowable(items, bulletType="bullet", start="circle", bulletFontName="Helvetica")
        )
        story.append(Spacer(1, 6))

    doc.build(story)
    print(f"Generated {output_path}")


if __name__ == "__main__":
    main()
