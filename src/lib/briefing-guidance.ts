export interface BriefingGuidance {
  notesTitle: string;
  notes: { title: string; text: string }[];
  evidenceTitle: string;
  evidenceIntro: string;
  evidence: string[];
  adviserCopy: string;
}

const guidance: Record<string, BriefingGuidance> = {
  'The British home': {
    notesTitle: 'Read the building before specifying the work.',
    notes: [
      { title: 'Construction', text: 'Establish the age, wall build-up, roof form and floor construction. A solid-brick terrace and an inter-war cavity-wall semi require different details.' },
      { title: 'Condition', text: 'Record damp, defective pointing, blocked air bricks and leaking rainwater goods before insulation is considered. Sound fabric comes first.' },
      { title: 'Setting', text: 'Check conservation-area or listed-building constraints early, particularly where external finishes, windows or roof coverings may change.' },
    ],
    evidenceTitle: 'A useful property record',
    evidenceIntro: 'A first conversation does not require a technical file, but these items make subsequent advice more precise.',
    evidence: ['The current EPC, if one is registered', 'A handful of clear photographs of the exterior, loft and heating', 'Any existing survey, planning consent or previous improvement records'],
    adviserCopy: 'We help you identify the construction and circumstances that matter, then set out the questions a qualified assessor should resolve before any measure is chosen.',
  },
  'Grants & payments': {
    notesTitle: 'Three financial points to establish in writing.',
    notes: [
      { title: 'The administrator', text: 'Confirm whether a local authority, energy supplier or MCS-certified installer is responsible for the application and formal approval.' },
      { title: 'The household position', text: 'Ask for the approved works, any contribution and optional extras to be itemised before you consent. A headline grant is not a personal cash award.' },
      { title: 'The payment route', text: 'Public grant funding is ordinarily settled with the delivery partner or installer. Never pay a cold caller to release or reserve funding.' },
    ],
    evidenceTitle: 'What the formal application may require',
    evidenceIntro: 'Provide financial evidence only through the scheme administrator’s secure process, never through an initial advisory enquiry.',
    evidence: ['Proof of tenure and, for rented homes, landlord consent', 'Household income, benefit or postcode evidence requested by the administrator', 'The EPC record and a technical assessment of the proposed works'],
    adviserCopy: 'We distinguish published grant rules from estimated market prices, explain who confirms each figure and help you prepare a clear enquiry without promising approval.',
  },
  'Home improvements': {
    notesTitle: 'A sound specification resolves more than heat loss.',
    notes: [
      { title: 'Moisture movement', text: 'Insulation, airtightness and ventilation must be designed together so that everyday moisture can leave the building without damaging fabric.' },
      { title: 'Junctions and finishes', text: 'Window reveals, eaves, floors and service penetrations often determine whether an installation performs as intended.' },
      { title: 'Commissioning', text: 'Heating, solar and battery systems need documented testing, controls guidance and the relevant electrical or MCS certification.' },
    ],
    evidenceTitle: 'Before accepting a quotation',
    evidenceIntro: 'A considered proposal should allow you to compare like with like rather than choosing on a headline price alone.',
    evidence: ['A room-by-room or element-by-element scope of work', 'Named products, accreditation requirements and warranty terms', 'Making good, disposal, commissioning and handover arrangements'],
    adviserCopy: 'We explain the practical implications of each measure in plain English. Technical design remains with the qualified retrofit and installation professionals.',
  },
  'The process': {
    notesTitle: 'Keep each stage clear and properly documented.',
    notes: [
      { title: 'One accurate record', text: 'Use the same property address, tenure and household information throughout so that avoidable discrepancies do not delay review.' },
      { title: 'Consent before works', text: 'Read the final schedule carefully and raise questions before installation begins. You should know what is included and who is attending.' },
      { title: 'A complete handover', text: 'Keep certificates, guarantees, operating instructions and the final EPC together for future maintenance, sale or remortgage.' },
    ],
    evidenceTitle: 'Your project file',
    evidenceIntro: 'A simple folder, digital or paper, is enough to keep the process orderly.',
    evidence: ['Enquiry and eligibility correspondence', 'Survey findings and the approved schedule of works', 'Completion certificates, guarantees and operating guidance'],
    adviserCopy: 'We help you prepare for each conversation and understand the division of responsibility between adviser, council, assessor and installer.',
  },
  Eligibility: {
    notesTitle: 'Eligibility is a household and property assessment.',
    notes: [
      { title: 'More than one route', text: 'Income, qualifying benefits and eligible postcode pathways should be considered together rather than treating a single answer as decisive.' },
      { title: 'The property still matters', text: 'Meeting household criteria does not make every measure suitable. EPC band, condition and technical feasibility remain part of the decision.' },
      { title: 'Formal confirmation', text: 'Only the scheme administrator can confirm eligibility and available funding after reviewing the required evidence.' },
    ],
    evidenceTitle: 'Prepare without oversharing',
    evidenceIntro: 'A postcode and broad household circumstances are enough for preliminary guidance. Sensitive documents belong with the formal administrator.',
    evidence: ['Your full postcode and property tenure', 'Your EPC rating, if known, and existing heating type', 'A broad indication of the income, benefit or postcode route you wish to explore'],
    adviserCopy: 'Our preliminary check identifies the route worth investigating and what remains uncertain. It does not issue approval or reserve public funding.',
  },
  'The practice': {
    notesTitle: 'The standards behind our advice.',
    notes: [
      { title: 'Independent', text: 'We do not present ourselves as a government body and do not describe a preliminary conversation as a grant award.' },
      { title: 'Specific', text: 'Advice should respond to the building and household in question, not a standard sales script or an assumed package of products.' },
      { title: 'Recorded', text: 'Important distinctions, estimated figures and unresolved questions should be set out clearly enough for you to refer back to them.' },
    ],
    evidenceTitle: 'What you can expect from us',
    evidenceIntro: 'Good advisory conduct is practical: careful listening, clear boundaries and an intelligible next step.',
    evidence: ['A personal review of the information you choose to provide', 'Plain-English guidance with indicative figures identified as such', 'No obligation to proceed and no request for sensitive financial documents at first contact'],
    adviserCopy: 'We provide the preliminary explanation and preparation described in this briefing; assessment, approval and installation sit with the appointed professionals.',
  },
  'Guidance notes': {
    notesTitle: 'Use guidance as a basis for better questions.',
    notes: [
      { title: 'Check the date', text: 'Scheme rules, tax treatment and delivery windows can change. Confirm the current position before making a financial commitment.' },
      { title: 'Separate fact from estimate', text: 'Published grant amounts differ from typical market prices, potential savings and property-specific quotations.' },
      { title: 'Keep the whole house in view', text: 'Energy bills and comfort depend on fabric, ventilation, heating, occupancy and tariffs together rather than one product alone.' },
    ],
    evidenceTitle: 'A practical reading checklist',
    evidenceIntro: 'When reviewing any home-energy advice, look for these details before relying on it.',
    evidence: ['The named scheme, administrator and publication date', 'Whether figures are official limits, estimates or quotations', 'The assumptions behind any claimed savings or suitability'],
    adviserCopy: 'We point you towards the relevant primary guidance and explain its implications without replacing the administrator’s formal decision.',
  },
  Correspondence: {
    notesTitle: 'A little context helps us reply usefully.',
    notes: [
      { title: 'Your property', text: 'A postcode, broad property type and existing heating arrangement allow us to identify the most relevant guidance.' },
      { title: 'Your question', text: 'Tell us whether you are concerned with eligibility, cost, suitable measures or the next administrative step.' },
      { title: 'Your preferred reply', text: 'Leave an email address or daytime telephone number and tell us which you prefer; there is no obligation to arrange a call.' },
    ],
    evidenceTitle: 'What not to send initially',
    evidenceIntro: 'The first enquiry should contain only what is needed to respond to your question.',
    evidence: ['No bank statements, identity documents or benefit award letters', 'No passwords, account credentials or full payment details', 'No sensitive household information beyond the broad circumstances relevant to your enquiry'],
    adviserCopy: 'An adviser reads your message and replies personally, ordinarily within two working days, with a clear explanation and an optional next step.',
  },
};

const fallback = guidance['Guidance notes']!;

export function briefingGuidance(group: string): BriefingGuidance {
  return guidance[group] ?? fallback;
}
