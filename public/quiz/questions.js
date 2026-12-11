/*
  this is the only file that changes when the quiz switches to a new class.
  the page, the layout, the games and the settings don't care what class it is.

  to switch classes: replace everything below this note (COURSE, COMPS, SECTION_CH, SHORT, QB and ACR),
  and give COURSE a new id. nothing else in this folder needs to change.

  ----------------------------------------------------------------------------
  COURSE
    id               a short name for the class, like 'c777'. progress (missed questions, scores, bests)
                     is saved in the browser under it, and the quiz starts fresh whenever the id changes,
                     so a new class always needs a new id
    name             shown in the browser tab, like 'C777'
    eyebrow          the small line above the page titles, like 'WGU C777 · Web Development'
    source           the label before the chapter number on a question's tag bar, like 'Textbook ch.'
                     (leave it '' to hide the chapter tag)
    searchHint       the example text in the browse search box
    acronymExamples  a few acronyms for the acronyms game's intro, like 'HTML, CSS and DOM'
                     (leave it '' to leave the examples out)

  COMPS, SECTION_CH, SHORT
    the class's sections, numbered from 1 (any amount, not just 7)
    COMPS       the full name of each competency, shown on the drill screen
    SECTION_CH  a small line under each name, like 'ch. 3, 5, 11'
    SHORT       a short name for the tag bar, like 'HW & SW'

  QB, the questions. each one:
    id    a unique id like 'C1-01'. it's how a question's right and missed history is remembered
    c     the competency number it belongs to (a key of COMPS)
    t     a topic label, shown on the tag bar
    d     difficulty: 1 for a standard question, 2 for a scenario or hard one
    q     the question
    o     exactly 4 options. o[0] is ALWAYS the correct answer. the quiz shuffles them on screen
    e     why the correct answer is right
    w     exactly 3 strings. w[0] says why o[1] is wrong, w[1] why o[2], w[2] why o[3]
    ch    the chapter number, shown on the tag bar (optional)
    optional flags: pa: 1 marks an official pre-assessment question, pr: 1 marks a question that
    supports one, ng: 1 shows a 'not in study guide' tag
    example:
      { "id": "C1-01", "c": 1, "t": "Basics", "d": 1, "ch": 2,
        "q": "Which of these is a fruit?",
        "o": ["An apple", "A carrot", "A potato", "An onion"],
        "e": "An apple grows from a flower and holds seeds, which makes it a fruit.",
        "w": ["A carrot is a root.", "A potato is a tuber, the swollen part of a stem.", "An onion is a bulb."] }

  ACR, the acronyms for the acronyms game. each one:
    a  the acronym      f  what it stands for      d  one line on what it is      c  its competency number
    example: { "a": "HTML", "f": "Hypertext Markup Language", "d": "The language that structures a web page.", "c": 1 }
  ----------------------------------------------------------------------------
*/
/* exported COURSE, COMPS, SECTION_CH, SHORT, QB, ACR */

const COURSE = {
  id: 'none',
  name: '',
  eyebrow: 'Practice quiz',
  source: '',
  searchHint: 'Search',
  acronymExamples: ''
};

const COMPS = {};
const SECTION_CH = {};
const SHORT = {};

const QB = [];

const ACR = [];
