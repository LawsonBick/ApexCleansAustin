import {windowPricing} from './site';
import type { QuoteService } from './quote-context';

export type Article = {
  slug: string; title: string; description: string; category: string;
  service: QuoteService; updatedAt: string; summary: string[];
  sections: [string, string][]; related: string[];
  comparison?: { headers: string[]; rows: string[][] };
};
const updatedAt = '2026-12-06';
export const articles: Article[] = [
  {
    slug: 'window-cleaning-cost', title: 'Window cleaning cost in Austin: how to compare quotes',
    description: 'Apex window cleaning starts at $200 for one-story homes and $250 for two-story homes. An on-site visit confirms the included work and final price.',
    category: 'Planning', service: 'window-cleaning', updatedAt,
    summary: ['Compare the same sides of the glass and the same window components.', 'Ask how access, persistent spots and extra work affect the estimate.', `Apex starts at $${windowPricing.oneStory} for one-story homes and $${windowPricing.twoStory} for two-story homes, with final pricing confirmed on site.`],
    comparison: { headers: ['Scope', 'Describe in your request', 'Confirm in the estimate'], rows: [
      ['Exterior glass', 'Approximate window count, floors and access', 'Which panes and glass doors are included'],
      ['Interior + exterior', 'Both sides, occupied rooms and nearby furniture', 'Interior access and preparation'],
      ['Screens and tracks', 'Which components need attention and their condition', 'Whether removal, cleaning or detailing is included'],
      ['Persistent marks', 'Sprinkler spotting, paint, adhesive or other residue', 'Suitability, proposed treatment and any separate cost'],
    ] },
    sections: [
      ['Apex’s window-cleaning starting prices', `One-story homes start at $${windowPricing.oneStory}; two-story homes start at $${windowPricing.twoStory}. These are starting prices for residential window cleaning, not a fixed price for every home.\n\n${windowPricing.note} Tell Brett whether you want exterior glass, interior glass or both. Do not assume a particular combination of glass, screens or tracks is included in a starting price. Those details are agreed at the visit.`],
      ['Why window count is only a starting point', 'A row of accessible ground-floor windows and a tall wall of architectural glass can involve very different work. Pane size, individual divided panes, height and the route to the glass all matter. Interior and exterior cleaning also require different access.\n\nWhen comparing Austin-area quotes, describe the same windows to each provider. Ask how a “window” is counted, whether glass doors are included, and whether the price covers one side or both. A lower total is only useful when you know what that total buys.'],
      ['Separate routine cleaning from additional treatment', 'List screens, tracks and any persistent spotting in the first request. Do not assume they are included because the estimate says “window cleaning.” Describe paint, stickers, construction residue or long-standing marks before agreeing to the work.\n\nThe cleaner may need more information before deciding whether a treatment is suitable. Ask for any additional cost to be explained before approval. Cleaning is not a repair for scratched glass or a failed seal.'],
      ['Compare two scopes, not two unexplained prices', 'For example, one quote might cover exterior glass only, while another includes both sides plus selected screens. Ask each provider to separate the work you need now from optional additions. This makes it possible to compare the same scope or choose a smaller initial visit deliberately.\n\nApex provides individual estimates rather than a fixed price for every home. Share your city or ZIP code, the sides you want cleaned, the approximate scale of the work and any access concerns. Quotes are completed on site. Apex will arrange a property visit before confirming the scope and final price.'],
      ['A useful request you can adapt', '“I am in [city]. I would like [exterior / interior and exterior] glass cleaned, including [glass doors or other areas]. The home has [number of floors]. Please discuss [screens, tracks or persistent spots] separately. Access concerns are [gates, sloping ground or other details].”\n\nAn approximate description is enough to start. Do not climb or measure high windows to complete the form. Confirm the final scope, price and appointment directly with Apex.'],
    ], related: ['interior-vs-exterior-only', 'screens-tracks-and-glass', 'choose-window-cleaner'],
  },
  {
    slug: 'how-often-clean-windows', title: 'How often should you clean windows in Austin and Lake Travis?',
    description: 'Plan window cleaning around visible buildup, sprinkler exposure and indoor use. Choose when exterior-only or both sides need attention.',
    category: 'Window care', service: 'window-cleaning', updatedAt,
    summary: ['Use visible conditions to decide when cleaning is worthwhile.', 'Interior and exterior glass may need different intervals.', 'Record what changes after a cleaning before committing to a recurring plan.'],
    sections: [
      ['Start with the windows you notice most', 'Look at the glass you use every day: the patio doors, kitchen windows or panes facing your main view. Notice whether the problem is loose dust, fingerprints, recurring water spots or a film that affects the light. Different parts of one home may need attention at different times.\n\nThere is no single calendar interval that fits every Austin or Lake Travis property. Exposure, nearby activity, water contact and indoor use can change how quickly windows look dirty. Choose a scope based on what is actually present rather than assuming the whole home needs identical treatment.'],
      ['Keep a simple record after cleaning', 'After the next visit, note which windows were cleaned and whether the work included the inside, outside, screens or tracks. Check the same panes periodically from the same safe location. When the view stops looking clear to you, record the conditions and elapsed time.\n\nThose observations are more useful to a cleaner than a guess about frequency. Share them with Apex when discussing another visit. Availability and any recurring arrangements should be agreed directly; the first quote does not create a maintenance contract.'],
      ['Choose exterior-only when it matches the buildup', 'Exterior glass may need attention while indoor glass remains clear. In that case, ask about an exterior-only scope. If fingerprints, pet marks or indoor film are also visible, include the inside. Do not automatically add screens or track detailing unless they need attention and are part of the agreed estimate.'],
      ['Respond to persistent spotting differently', 'A window repeatedly exposed to sprinklers may develop marks that need assessment beyond routine washing. Describe the pattern and how long it has been visible. More frequent ordinary cleaning is not a promise of stain removal.\n\nIf you are planning around guests, photographs or another event, share your preferred date early. Apex can discuss timing and scope, but an inquiry does not reserve an appointment.'],
    ], related: ['interior-vs-exterior-only', 'hard-water-stains-on-windows', 'window-cleaning-cost'],
  },
  {
    slug: 'interior-vs-exterior-only', title: 'Interior or exterior-only window cleaning: which do you need?',
    description: 'Compare exterior-only and both-sides window cleaning, preparation and optional screen or track work before requesting your estimate.',
    category: 'Window care', service: 'window-cleaning', updatedAt,
    summary: ['Check which side of the glass is affecting the view.', 'Interior work requires access to rooms and the window area.', 'Screens, tracks and difficult spots should be named separately.'],
    comparison: { headers: ['Option', 'When to discuss it', 'What to confirm'], rows: [
      ['Exterior only', 'Outdoor buildup is visible and inside glass looks clear', 'Exterior access, included panes and any screens'],
      ['Interior + exterior', 'Fingerprints or indoor film affect the view too', 'Room access, nearby items and both sides in the scope'],
      ['Selected windows', 'A few doors or panes need particular attention', 'Exact locations and whether a limited visit is suitable'],
    ] },
    sections: [
      ['Check from both sides before choosing', 'Look at an accessible window from indoors and outdoors, ideally when reflections do not hide the marks. Fingerprints or pet marks on the room side point to a different scope from visible outdoor dust. A dull view can come from both sides, so cleaning only one may not resolve everything you notice.\n\nDo not lean out of windows or climb to inspect upper panes. Describe what you can see safely and ask Apex to clarify uncertain areas when discussing the work.'],
      ['What an exterior-only request should say', 'Identify the windows and glass doors you want included, the number of floors, and access concerns such as gates, decks or steep ground. Mention screens that cover the glass and any stubborn spots. Exterior-only does not automatically include screen cleaning, tracks or mineral-deposit treatment.\n\nIf the interior glass is still clear, this scope may match your needs. Ask for the estimate to identify the exterior surfaces so there is no confusion about which side is included.'],
      ['Preparing for interior cleaning', 'Discuss room access, pets, alarms and delicate items near the windows before the visit. Ask which items should be moved and who will handle them. Let Apex know about glass above stairs or behind large furniture so access can be reviewed before scheduling.\n\nInterior-and-exterior work should appear explicitly in the estimate. Screens, tracks and other components still need their own discussion; “both sides” describes the glass, not every part of the window.'],
      ['If marks remain between the panes', 'Cloudiness or marks that appear to be inside a sealed unit may not be on a reachable surface. Describe the location and history instead of assuming a more intensive cleaning will fix it. Cleaning cannot repair failed seals or damaged glass.\n\nStart your quote with the scope that seems right and explain any uncertainty in the optional details field. Apex can discuss the work before an appointment is agreed.'],
    ], related: ['screens-tracks-and-glass', 'window-cleaning-cost', 'hard-water-stains-on-windows'],
  },
  {
    slug: 'hard-water-stains-on-windows', title: 'Hard-water spots on windows: what to ask before cleaning',
    description: 'Describe stubborn water spots, sprinkler exposure and cloudy glass before booking. Learn what to clarify about cleaning, treatment and expectations.',
    category: 'Window care', service: 'window-cleaning', updatedAt,
    summary: ['Describe the marks and repeated water exposure without guessing at the cause.', 'Routine washing does not promise removal of every deposit.', 'Confirm suitability and extra treatment before approving the work.'],
    sections: [
      ['Record what you see and where', 'Tell the cleaner whether the marks look like individual droplets, streaks or a cloudy patch. Note whether they are concentrated near sprinklers, on particular panes, or on only one side. Explain roughly how long they have been visible and whether they changed after previous cleaning.\n\nThese details help frame the assessment, but they do not diagnose the glass. Surface buildup, coatings, damaged glass and problems within a sealed unit can need different responses. A photo taken safely from the ground may help a later conversation.'],
      ['Keep ordinary cleaning and spot treatment separate', 'A regular glass-cleaning estimate should not be read as a guarantee of removing persistent deposits. Mention stubborn spotting before booking and ask whether Apex can assess it. Confirm the surfaces to be treated, what outcome is realistic and whether there is a separate charge.\n\nIf treatment is proposed, ask how existing coatings, nearby finishes and glass condition will be taken into account. It is better to agree on limits in advance than to assume every mark can be removed.'],
      ['Avoid experimenting with the finish', 'Do not use aggressive abrasives or an unverified chemical treatment simply because a mark is difficult to remove. Share the window manufacturer’s care instructions and any history of tint, coatings or prior damage with the cleaner.\n\nCleaning is not a repair for scratches, etching or failed seals. If the issue appears to be within a sealed unit or involves damage, ask the relevant window specialist about the next step.'],
      ['Discuss the source of repeated exposure', 'If the same area is repeatedly getting wet, describe that pattern when requesting a quote. Addressing the source of water contact may be part of the longer-term plan for the property. Do not assume a one-time treatment will prevent marks from returning.\n\nUse the optional details field to say, for example, “Persistent spots on exterior ground-floor glass near sprinklers.” Apex can discuss the condition and a suitable scope before work is confirmed.'],
    ], related: ['window-cleaning-cost', 'how-often-clean-windows', 'architectural-window-cleaning'],
  },
  {
    slug: 'screens-tracks-and-glass', title: 'Screens, tracks and glass: what belongs in your window-cleaning quote?',
    description: 'Avoid scope surprises by asking about screens, window tracks, removal and detailing separately from the glass.',
    category: 'Window care', service: 'window-cleaning', updatedAt,
    summary: ['Glass, screens and tracks are separate parts of the job.', 'Mention fitted, fragile or damaged screens before the visit.', 'Confirm any removal, detailing and extra cost in advance.'],
    sections: [
      ['Name the components you want cleaned', 'A window-cleaning quote may describe the glass without including every nearby component. Screens can carry buildup while tracks hold a different kind of debris. Ask for the estimate to name the glass sides, screens and tracks you want addressed rather than relying on a general label.\n\nWalk through your priorities at ground level and list the windows that need extra attention. An approximate count and description are enough to start a discussion; you do not need to dismantle a window to request a quote.'],
      ['Describe screens before anyone removes them', 'Mention solar screens, fitted screens, brittle frames, tears, unusual fasteners or components that are difficult to release. Share any known instructions. Removal and cleaning need to suit the material and condition, and a cleaning request does not include repair or replacement unless separately agreed.'],
      ['Ask what track work means', 'Track cleaning can mean different things in different estimates. Ask which accessible areas will be addressed and how much detailing is proposed. Point out damaged parts, standing water or movement problems rather than assuming these are simply cleaning issues.\n\nConfirm any additional cost before work starts. If your priority is the view through the glass, a smaller initial scope may be appropriate; if tracks and screens are the main concern, say so clearly.'],
      ['Bring the scope together', 'Before scheduling, confirm the included components, access requirements and preparation. Discuss room entry for interior work and gate access for outside work. Keep the written estimate so everyone has the same description of the visit.'],
    ], related: ['window-cleaning-cost', 'interior-vs-exterior-only', 'choose-window-cleaner'],
  },
  {
    slug: 'architectural-window-cleaning', title: 'Planning window cleaning for large panes and architectural glass',
    description: 'Prepare a useful quote request for tall windows, corner glazing, upper floors and glass with special access or care requirements.',
    category: 'Planning', service: 'window-cleaning', updatedAt,
    summary: ['Describe height, layout and access rather than pane count alone.', 'Share known coatings and manufacturer care instructions.', 'Confirm which areas can be reached before booking.'],
    sections: [
      ['Describe the layout from a safe place', 'Large picture windows, corner glazing and glass above stairwells need a useful description of both sides. Mention upper floors, overhangs, balconies and changes in ground level. A pane that is easy to see may not be straightforward to reach.\n\nDo not climb to measure or photograph the glass. Existing plans, approximate dimensions or ground-level observations can help start the quote. Apex reviews high or difficult access before confirming the work.'],
      ['Explain what surrounds the glass', 'For the interior, mention furniture, narrow passages, stairs and delicate finishes. Outside, describe decks, planted areas, sloping ground and gates. Ask about the preparation needed and who will move nearby items before the appointment.'],
      ['Share the care history', 'Tell Apex about tint, coatings, scratches, persistent spots or known seal issues. If you have manufacturer instructions, make them available when discussing the approach. Routine cleaning and treatment of construction residue are different scopes.\n\nCleaning cannot repair glass damage or a failed seal. Describe any concern early so expectations and suitability can be addressed.'],
      ['Agree on the reachable scope', 'Ask the estimate to identify the panes, glass doors and sides included, along with any access limitations. Screens, tracks and stubborn marks should be discussed separately. If some areas require further assessment, confirm them before treating the visit as booked.'],
    ], related: ['window-cleaning-cost', 'hard-water-stains-on-windows', 'interior-vs-exterior-only'],
  },
  {
    slug: 'choose-window-cleaner', title: 'How to compare window cleaners: scope, proof and communication',
    description: 'Use practical questions to compare window-cleaning estimates, project examples, access arrangements and expectations.',
    category: 'Planning', service: 'window-cleaning', updatedAt,
    summary: ['Compare written scopes before headline prices.', 'Look for original reviews and relevant work examples.', 'Confirm preparation, extra work and scheduling directly.'],
    sections: [
      ['Ask each business to quote the same work', 'Describe the same windows, glass sides and access requirements to each provider. Ask how screens, tracks, large panes and persistent spotting are handled. If one estimate excludes an item you need, request clarification before comparing the totals.\n\nA useful estimate identifies the work included, any limits and how additional treatment would be approved. Ask questions while the scope is still being discussed.'],
      ['Look for evidence relevant to your home', 'Read original customer reviews in context and inspect the type of work shown in a gallery. A patio cleaning example demonstrates a different service from window cleaning. Ask about experience with the surfaces and access involved in your own project.\n\nBefore-and-after images are more useful when the service is identified and differences in lighting or angle are acknowledged. Do not assume every gallery image documents a before-and-after result.'],
      ['Make the visit practical', 'Discuss access to rooms, gates, pets and delicate items near the work. Ask what should be moved, how weather changes are handled and how to reach the business with questions. If your preferred date matters, confirm availability directly.'],
      ['Keep the decision tied to your priorities', 'Decide which areas matter most and which extras can be considered separately. A clear conversation can prevent scope surprises. Apex provides free on-site estimates and confirms the scope and final price after visiting; submitting a request begins that conversation and does not book an appointment.'],
    ], related: ['window-cleaning-cost', 'screens-tracks-and-glass', 'architectural-window-cleaning'],
  },
  {
    slug: 'solar-panel-cleaning-guide', title: 'What to share for a solar panel cleaning quote',
    description: 'Prepare panel information, manufacturer care guidance and access details for a residential solar-cleaning inquiry.',
    category: 'Solar care', service: 'solar-panel-cleaning', updatedAt,
    summary: ['Use installation documents for panel and roof information.', 'Access and manufacturer guidance shape the assessment.', 'Cleaning is separate from electrical repairs or output guarantees.'],
    sections: [
      ['Start with information you already have', 'Share the panel count if known, the manufacturer and any cleaning instructions supplied with the installation. Installation paperwork may describe the array without requiring you to climb. If information is missing, say so rather than guessing.\n\nTell Apex the service city and whether the panels are on a roof or another structure. Cleaning suitability and scope are confirmed for the installation.'],
      ['Describe access without climbing', 'Roof height, pitch, material and the route to the array affect the assessment. Mention gates and obstacles you can see safely from the ground. Do not climb onto the roof to count panels or take close-up photographs for a quote.'],
      ['Distinguish surface buildup from a system fault', 'Explain whether the concern is visible dust, bird droppings or an unexpected change in output. Cleaning is not an electrical inspection or panel repair. If there are signs of damage or an unexplained system problem, discuss it with the installer before arranging cleaning.\n\nApex does not promise a particular percentage increase in electricity production. An estimate should describe the cleaning work rather than guarantee an energy result.'],
      ['Confirm the visit and any other work', 'Ask about preparation, suitable conditions and access before agreeing to a date. If windows also need attention, list them in the same inquiry so both scopes can be discussed. A combined request does not imply a bundle discount or confirmed appointment.'],
    ], related: ['solar-panel-cleaning-frequency', 'window-solar-care-after-storms'],
  },
  {
    slug: 'solar-panel-cleaning-frequency', title: 'When should solar panels be cleaned?',
    description: 'Use manufacturer guidance, visible conditions and safe access to discuss solar panel cleaning without assuming a fixed schedule or energy gain.',
    category: 'Solar care', service: 'solar-panel-cleaning', updatedAt,
    summary: ['Start with the care instructions for your installation.', 'Visible buildup and performance concerns are different questions.', 'Arrange access assessment before confirming a visit.'],
    sections: [
      ['Use the installation guidance first', 'Check the manufacturer or installer’s cleaning and maintenance instructions. Requirements can differ by system, so a schedule recommended for another home may not suit yours. Keep those instructions available when requesting an estimate.\n\nIf the documents are unclear, ask the installer about the relevant care requirements before choosing a cleaning method or interval.'],
      ['Describe the condition you can safely observe', 'From ground level, note visible buildup and where it appears. Tell Apex if the concern is concentrated on a few panels or looks more widespread. You do not need roof-level photos to begin the conversation.\n\nDo not use visible dirt alone to diagnose an output problem. Weather, shading and equipment condition can also affect performance. Refer faults or unexplained changes to the installer.'],
      ['Review needs after a visit', 'Keep a record of the agreed cleaning scope and the conditions that prompted it. If buildup returns, discuss that pattern alongside the manufacturer’s guidance. No fixed maintenance interval or production increase is promised by an initial quote.'],
      ['Confirm access and scheduling', 'Roof pitch, height and material must be considered before work is agreed. Describe any changes to access and ask about suitable conditions for the visit. Contact Apex with your city and installation details to discuss an individual estimate.'],
    ], related: ['solar-panel-cleaning-guide', 'window-solar-care-after-storms'],
  },
  {
    slug: 'window-solar-care-after-storms', title: 'Checking windows and solar panels after a storm',
    description: 'Observe safely from the ground, distinguish cleaning from repairs and prepare useful details for an exterior-cleaning inquiry.',
    category: 'Seasonal care', service: 'multiple-services', updatedAt,
    summary: ['Observe from a safe location; do not climb for a cleaning inquiry.', 'Suspected damage needs the appropriate specialist before cleaning.', 'List windows and solar panels as separate parts of the scope.'],
    sections: [
      ['Look without entering a hazardous area', 'From a safe ground-level position, note visible dirt or debris on the glass and panels. Do not climb onto a roof or approach broken glass, loose equipment or suspected electrical damage. A cleaning request is not a storm-damage inspection.\n\nIf damage is suspected, contact the appropriate repair or installation specialist before arranging cleaning.'],
      ['Separate the surfaces and concerns', 'Describe affected windows, patio doors and solar panels individually. Explain whether you see ordinary surface buildup, stubborn residue or apparent damage. For solar panels, share installation guidance if available.\n\nCleaning suitability needs to be assessed for each surface. Do not assume the same treatment, access method or outcome applies to glass doors, windows and a rooftop array.'],
      ['Discuss the conditions for a visit', 'Outdoor work depends on suitable conditions and access. Mention blocked gates, inaccessible areas or other changes around the property when discussing scheduling. An inquiry does not reserve a date or confirm that every area can be reached.'],
      ['Request the work that remains after repairs', 'Once the relevant concerns have been assessed, share your city, the surfaces that need cleaning and any access information. Apex can discuss window cleaning and solar panel cleaning as separate scopes within one inquiry. There is no promised energy gain from panel cleaning and no assumption that routine washing removes every mark.'],
    ], related: ['solar-panel-cleaning-guide', 'architectural-window-cleaning', 'hard-water-stains-on-windows'],
  },
];
